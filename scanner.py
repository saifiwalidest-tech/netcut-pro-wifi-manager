#!/usr/bin/env python3
"""
NetCut Pro — Read-Only Local Wi-Fi / LAN Discovery Helper (scanner.py)
Pure Python 3 standard library. No external packages required.

Usage:
  python3 scanner.py --export real-devices.json
  python3 scanner.py --scan --export real-devices.json
  python3 scanner.py --serve --port 8787
"""

import argparse
import concurrent.futures
import json
import os
import platform
import re
import socket
import subprocess
import sys
import time
from http.server import BaseHTTPRequestHandler, ThreadingHTTPServer

OUI_VENDORS = {
    "00:1A:79": "LG Electronics",
    "00:D9:D1": "Sony",
    "30:AE:A4": "Espressif (IoT)",
    "24:6F:28": "Espressif (IoT)",
    "3C:52:82": "Intel",
    "A4:70:D6": "Samsung",
    "50:01:BB": "Samsung",
    "D0:81:7A": "Apple",
    "7C:6D:62": "Apple",
    "F0:18:98": "Apple",
    "64:09:80": "Xiaomi",
    "28:6C:07": "Xiaomi",
    "F4:F2:6D": "TP-Link",
    "50:C7:BF": "TP-Link",
    "C0:4A:00": "TP-Link",
    "00:18:AE": "Huawei",
    "48:46:FB": "Huawei",
    "44:19:B6": "Hikvision (Camera)",
    "C0:56:E3": "Hikvision (Camera)",
    "3C:EF:8C": "Dahua (Camera)",
    "E0:50:8B": "Dahua (Camera)",
    "EC:71:DB": "Reolink (Camera)",
    "B8:27:EB": "Raspberry Pi",
    "DC:A6:32": "Raspberry Pi",
    "E4:5F:01": "Raspberry Pi",
    "D8:3A:DD": "Raspberry Pi",
    "18:B4:30": "Google / Nest",
    "F4:F5:D8": "Google",
    "44:65:0D": "Amazon",
    "74:C2:46": "Amazon",
    "00:0C:29": "VMware",
    "08:00:27": "VirtualBox",
}

COMMON_PORTS = {
    22: "SSH",
    53: "DNS",
    80: "HTTP",
    443: "HTTPS",
    445: "SMB",
    554: "RTSP (Camera)",
    37777: "Dahua CCTV",
    8000: "Hikvision/API",
    8008: "Cast/TV",
    8080: "HTTP-Alt",
    62078: "iOS Sync",
}


def get_local_ip() -> str:
    try:
        s = socket.socket(socket.AF_INET, socket.SOCK_DGRAM)
        s.settimeout(0.5)
        s.connect(("8.8.8.8", 80))
        ip = s.getsockname()[0]
        s.close()
        return ip
    except Exception:
        return "192.168.1.10"


def lookup_vendor(mac: str) -> str:
    prefix = mac.upper().replace("-", ":")[:8]
    return OUI_VENDORS.get(prefix, "Unknown Vendor")


def ping_host(ip: str) -> tuple[str, int]:
    is_win = platform.system().lower().startswith("win")
    cmd = ["ping", "-n", "1", "-w", "400", ip] if is_win else ["ping", "-c", "1", "-W", "1", ip]
    start = time.time()
    try:
        res = subprocess.run(cmd, stdout=subprocess.PIPE, stderr=subprocess.DEVNULL, text=True, timeout=1.5)
        if res.returncode == 0:
            m = re.search(r"time[=<]\s*([\d.]+)\s*ms", res.stdout, re.IGNORECASE)
            rtt = int(round(float(m.group(1)))) if m else int(round((time.time() - start) * 1000))
            return ip, max(1, rtt)
    except Exception:
        pass
    return ip, 0


def parse_arp_table() -> dict[str, str]:
    devices: dict[str, str] = {}
    # 1. Linux / Android /proc/net/arp
    if os.path.exists("/proc/net/arp"):
        try:
            with open("/proc/net/arp", "r", encoding="utf-8", errors="ignore") as f:
                for line in f.readlines()[1:]:
                    parts = line.split()
                    if len(parts) >= 4 and parts[3] != "00:00:00:00:00:00":
                        devices[parts[0]] = parts[3].upper()
        except Exception:
            pass

    # 2. ip neigh
    if not devices:
        try:
            out = subprocess.check_output(["ip", "neigh"], text=True, stderr=subprocess.DEVNULL, timeout=3)
            for line in out.splitlines():
                m = re.search(r"(\d+\.\d+\.\d+\.\d+).*lladdr\s+([0-9a-fA-F:]{17})", line)
                if m:
                    devices[m.group(1)] = m.group(2).upper()
        except Exception:
            pass

    # 3. arp -a (Windows / macOS / fallback)
    if not devices:
        try:
            out = subprocess.check_output(["arp", "-a"], text=True, stderr=subprocess.DEVNULL, timeout=4)
            for line in out.splitlines():
                m = re.search(r"(\d+\.\d+\.\d+\.\d+).*?([0-9a-fA-F]{2}[:-]){5}[0-9a-fA-F]{2}", line)
                if m:
                    ip = m.group(1)
                    mac_m = re.search(r"([0-9a-fA-F]{2}(?:[:-][0-9a-fA-F]{2}){5})", line)
                    if mac_m:
                        mac = mac_m.group(1).replace("-", ":").upper()
                        if mac != "FF:FF:FF:FF:FF:FF":
                            devices[ip] = mac
        except Exception:
            pass

    return devices


def scan_ports(ip: str, ports: list[int] | None = None) -> list[int]:
    targets = ports if ports is not None else list(COMMON_PORTS.keys())
    open_ports: list[int] = []
    for port in targets:
        try:
            with socket.create_connection((ip, port), timeout=0.22):
                open_ports.append(port)
        except Exception:
            pass
    return open_ports


def guess_type(ip: str, hostname: str, vendor: str, open_ports: list[int], gateway_ip: str) -> str:
    if ip == gateway_ip:
        return "router"
    v = (vendor + " " + hostname).lower()
    if 554 in open_ports or 37777 in open_ports or any(k in v for k in ("hikvision", "dahua", "reolink", "cam", "ipc")):
        return "iot"
    if 62078 in open_ports or any(k in v for k in ("iphone", "galaxy", "samsung", "xiaomi", "redmi", "android", "pixel")):
        return "phone"
    if 8008 in open_ports or any(k in v for k in ("tv", "roku", "chromecast", "lg")):
        return "tv"
    if "ipad" in v or "tablet" in v:
        return "tablet"
    if any(k in v for k in ("ps5", "playstation", "xbox", "nintendo", "sony")):
        return "console"
    if 22 in open_ports or 445 in open_ports or any(k in v for k in ("pc", "laptop", "desktop", "macbook", "intel", "raspberry")):
        return "laptop"
    if "espressif" in v or "nest" in v or "echo" in v:
        return "iot"
    return "phone"


def discover_devices(do_ping_sweep: bool = False, check_ports: bool = True) -> dict:
    local_ip = get_local_ip()
    prefix = ".".join(local_ip.split(".")[:3])
    gateway_ip = f"{prefix}.1"

    ping_map: dict[str, int] = {}
    if do_ping_sweep:
        ips = [f"{prefix}.{i}" for i in range(1, 255)]
        with concurrent.futures.ThreadPoolExecutor(max_workers=40) as ex:
            for ip, rtt in ex.map(ping_host, ips):
                if rtt > 0:
                    ping_map[ip] = rtt

    arp_map = parse_arp_table()
    all_ips = sorted(set(arp_map.keys()) | set(ping_map.keys()) | {local_ip}, key=lambda x: [int(p) for p in x.split(".")])

    devices = []
    for ip in all_ips:
        mac = arp_map.get(ip, "00:00:00:00:00:00")
        vendor = lookup_vendor(mac) if mac != "00:00:00:00:00:00" else "Local Subnet"
        hostname = ""
        try:
            hostname = socket.gethostbyaddr(ip)[0]
        except Exception:
            pass

        rtt = ping_map.get(ip, 1 if ip == local_ip else ping_host(ip)[1])
        ports = scan_ports(ip) if (check_ports and ip != local_ip) else []
        dev_type = guess_type(ip, hostname, vendor, ports, gateway_ip)

        name = hostname or (
            "Main Router" if ip == gateway_ip else
            "This Device (Scanner)" if ip == local_ip else
            ("IP Camera" if (554 in ports or 37777 in ports) else f"Device {ip.split('.')[-1]}")
        )

        port_labels = [f"{p} ({COMMON_PORTS.get(p, 'TCP')})" for p in ports]
        devices.append({
            "id": f"real-{ip.replace('.', '-')}",
            "name": name,
            "hostname": hostname,
            "ip": ip,
            "mac": mac,
            "vendor": vendor,
            "type": dev_type,
            "isGateway": ip == gateway_ip,
            "isSelf": ip == local_ip,
            "blocked": False,
            "trusted": ip in (gateway_ip, local_ip),
            "downLimit": 0,
            "upLimit": 0,
            "down": 0.0,
            "up": 0.0,
            "baseDown": 0.0,
            "baseUp": 0.0,
            "ping": rtt,
            "usageMB": 0,
            "schedule": "always",
            "openPorts": ports,
            "notes": (", ".join(port_labels)) if port_labels else ("Gateway" if ip == gateway_ip else ""),
        })

    return {
        "mode": "live",
        "subnet": f"{prefix}.0/24",
        "gateway": gateway_ip,
        "localIp": local_ip,
        "scannedAt": time.strftime("%Y-%m-%d %H:%M:%S"),
        "count": len(devices),
        "devices": devices,
    }


def make_handler(default_scan: bool, check_ports: bool):
    class ScannerHandler(BaseHTTPRequestHandler):
        def _send_json(self, code: int, payload: dict):
            raw = json.dumps(payload, ensure_ascii=False, indent=2).encode("utf-8")
            self.send_response(code)
            self.send_header("Content-Type", "application/json; charset=utf-8")
            self.send_header("Content-Length", str(len(raw)))
            self.send_header("Access-Control-Allow-Origin", "*")
            self.send_header("Access-Control-Allow-Methods", "GET, OPTIONS")
            self.send_header("Access-Control-Allow-Headers", "Content-Type")
            self.end_headers()
            self.wfile.write(raw)

        def do_OPTIONS(self):
            self._send_json(200, {"ok": True})

        def do_GET(self):
            if self.path.startswith("/api/devices"):
                deep = "deep=1" in self.path or default_scan
                data = discover_devices(do_ping_sweep=deep, check_ports=check_ports)
                self._send_json(200, data)
            elif self.path.startswith("/api/health"):
                self._send_json(200, {"status": "ok", "mode": "read-only-scanner"})
            else:
                self._send_json(404, {"error": "Not found. Use /api/devices"})

        def log_message(self, format, *args):
            print(f"[scanner] {self.address_string()} - {format % args}")

    return ScannerHandler


def main():
    parser = argparse.ArgumentParser(description="NetCut Pro read-only local network scanner")
    parser.add_argument("--scan", action="store_true", help="Run a safe ping sweep across the local /24 subnet")
    parser.add_argument("--no-ports", action="store_true", help="Skip common open-port checks")
    parser.add_argument("--export", type=str, default="", help="Write discovered devices to a JSON file")
    parser.add_argument("--serve", action="store_true", help="Start local JSON API server for NetCut Pro")
    parser.add_argument("--port", type=int, default=8787, help="Port for --serve (default: 8787)")
    args = parser.parse_args()

    if args.serve:
        print(f"Starting NetCut Pro local scanner API on http://127.0.0.1:{args.port}/api/devices")
        print("Read-only mode: inspects local ARP/ping table & common ports without packet injection.")
        server = ThreadingHTTPServer(("127.0.0.1", args.port), make_handler(args.scan, not args.no_ports))
        try:
            server.serve_forever()
        except KeyboardInterrupt:
            print("\nStopped.")
            return

    result = discover_devices(do_ping_sweep=args.scan, check_ports=not args.no_ports)
    if args.export:
        with open(args.export, "w", encoding="utf-8") as f:
            json.dump(result, f, ensure_ascii=False, indent=2)
        print(f"Exported {result['count']} device(s) on {result['subnet']} to {args.export}")
    else:
        print(json.dumps(result, ensure_ascii=False, indent=2))


if __name__ == "__main__":
    main()
