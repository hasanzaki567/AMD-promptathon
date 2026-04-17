import json
import argparse
import sys
from pathlib import Path

def check_inventory(threshold=10):
    data_path = Path(__file__).parent.parent.parent.parent / "data" / "inventory.json"
    try:
        with open(data_path) as f:
            inventory = json.load(f)
    except FileNotFoundError:
        print(json.dumps({"error": "inventory.json not found"}))
        sys.exit(1)

    alerts = []
    for item in inventory:
        qty = item.get("quantity", 0)
        status = "CRITICAL" if qty < 5 else "WARNING" if qty < threshold else "OK"
        if status != "OK":
            alerts.append({
                "id": item.get("id"),
                "name": item.get("name"),
                "quantity": qty,
                "status": status,
                "reorderQty": max(0, 30 - qty)
            })

    alerts.sort(key=lambda x: (0 if x["status"] == "CRITICAL" else 1, x["quantity"]))
    print(json.dumps({"alerts": alerts, "total": len(alerts)}))

if __name__ == "__main__":
    parser = argparse.ArgumentParser()
    parser.add_argument("--threshold", type=int, default=10)
    args = parser.parse_args()
    check_inventory(args.threshold)
