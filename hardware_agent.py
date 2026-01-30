import pandas as pd
import time
import json

# 1. Load the data
try:
    df = pd.read_csv('Occupancy_Estimation.csv')
    print(f"🚀 Antigravity Node: Initializing Open Agent Manager...")
    print(f"📊 Loaded {len(df)} sensor readings.")
except Exception as e:
    print(f"❌ Error loading CSV: {e}")
    exit()

# 2. Smart Column Mapping (Fixes the KeyError)
cols = {
    'temp': [c for c in df.columns if 'temp' in c.lower()][0],
    'occupancy': [c for c in df.columns if 'occupancy' in c.lower()][0],
    'co2': [c for c in df.columns if 'co2' in c.lower()][0],
    'light': [c for c in df.columns if 'light' in c.lower()][0]
}

print(f"✅ Columns mapped: {cols}")

# 3. Simulate the 'Live' feed
for i, row in df.iterrows():
    # Innovation Logic: The "Phantom Load" Check
    is_occupied = row[cols['occupancy']] > 0
    light_level = row[cols['light']]
    
    status = "OPTIMIZED"
    if not is_occupied and light_level > 100:
        status = "⚠️ PHANTOM LOAD DETECTED"

    sensor_data = {
        "room": "Zone_A1",
        "temp": round(row[cols['temp']], 2),
        "co2": row[cols['co2']],
        "status": status,
        "action": "Reduce_HVAC" if status != "OPTIMIZED" else "None"
    }
    
    print(f"📡 [OAM Agent] {json.dumps(sensor_data)}")
    
    # Wait 1 second between updates
    time.sleep(1)