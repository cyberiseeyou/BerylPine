import { NextResponse } from 'next/server';
import { exec } from 'child_process';
import util from 'util';

const execAsync = util.promisify(exec);

export async function POST(request: Request) {
  try {
    const { action, ssid = 'Free WiFi' } = await request.json();

    if (action === 'start') {
      await execAsync(`uci set wireless.@wifi-iface[1].disabled='0'`);
      await execAsync(`uci set wireless.@wifi-iface[1].ssid="${ssid}"`);
      await execAsync(`uci set wireless.@wifi-iface[1].encryption='none'`);
      await execAsync('uci commit wireless');
      await execAsync('wifi reload');
      return NextResponse.json({ success: true, message: `Honeypot "${ssid}" is now ACTIVE` });
    } else {
      await execAsync(`uci set wireless.@wifi-iface[1].disabled='1'`);
      await execAsync('uci commit wireless');
      await execAsync('wifi reload');
      return NextResponse.json({ success: true, message: 'Honeypot DISABLED' });
    }
    
  } catch (error: any) {
    return NextResponse.json({ error: 'Failed to toggle honeypot', details: error.message }, { status: 500 });
  }
}
