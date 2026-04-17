---
name: inventory-alert
description: Checks product stock levels, generates low-stock restock alerts, manages inventory for retailers. Use when retailer asks about stock levels, inventory, restocking, out-of-stock products, or supply management.
---

# Inventory Alert Skill

## Goal
Monitor stock and generate prioritized restock alerts for the retailer dashboard.

## Steps
1. Read /data/inventory.json
2. Flag items where quantity < threshold (default: 10)
3. Classify: CRITICAL (< 5), WARNING (5-10), OK (> 10)
4. Run: python scripts/check_inventory.py --threshold 10
5. Return markdown table: Product | Stock | Status | Action

## Rules
- CRITICAL items must be at top of output
- Always suggest reorder quantity = (30 - current stock)
- Never modify inventory file directly; only read and report
