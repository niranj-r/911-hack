"""
Human Interface Layer - Gemini Nudge Logic
This script will eventually generate human-friendly recommendations
based on the sensor telemetry from hardware_agent.py
"""

import time
import random

print("🧠 Gemini Nudge System: Initializing Human Interface Layer...")
print("="*60)

# Simulated "AI-generated" nudges based on sensor patterns
nudge_templates = [
    "💡 Room {room} is {temp}°C and unoccupied. Consider adjusting setpoint.",
    "🌡️ High thermal buoyancy detected in {room}. Opening vents naturally.",
    "⚡ Power consumption in {room} can be reduced by {savings}% with current occupancy.",
    "🌿 CO2 levels normal in {room}. HVAC efficiency optimal.",
    "❄️ Room {room} cooling naturally via convection. AC load reduced.",
]

# Simulate receiving data from hardware agent
print("🔄 Listening for telemetry from Antigravity Node...\n")

for i in range(5):
    # In a real implementation, this would receive data from hardware_agent.py
    # via API, message queue, or shared file
    
    # Simulated telemetry reception
    time.sleep(2)
    
    # Generate a nudge
    room = f"Zone_A{random.randint(1,3)}"
    temp = round(random.uniform(21, 27), 1)
    savings = random.randint(15, 35)
    
    nudge = random.choice(nudge_templates).format(
        room=room,
        temp=temp,
        savings=savings
    )
    
    print(f"📢 [Gemini Nudge #{i+1}] {nudge}")
    print(f"   └─ Action: {'Vent opened' if 'buoyancy' in nudge else 'Monitoring'}")
    print("-"*60)

print("\n✅ Nudge system demo complete!")
print("\n💭 Next Steps:")
print("   1. Integrate with actual Gemini API for real AI-generated nudges")
print("   2. Connect to hardware_agent.py telemetry stream")
print("   3. Display nudges on dashboard for building managers")
