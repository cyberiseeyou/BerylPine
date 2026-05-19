import { NextResponse } from 'next/server';
import { exec } from 'child_process';
import util from 'util';

const execAsync = util.promisify(exec);

export async function POST(request: Request) {
  try {
    const { rootPassword, managementSSID, managementPassword } = await request.json();

    if (!rootPassword || !managementSSID || !managementPassword) {
      return NextResponse.json({ error: 'All fields are required' }, { status: 400 });
    }

    // Set Root Password
    await execAsync(`(echo "${rootPassword}"; echo "${rootPassword}") | passwd root`);

    // Set Management SSID and Password via UCI
    await execAsync(`uci set wireless.@wifi-iface[0].ssid="${managementSSID}"`);
    await execAsync(`uci set wireless.@wifi-iface[0].key="${managementPassword}"`);
    await execAsync(`uci set wireless.@wifi-iface[0].encryption="psk2"`);
    await execAsync('uci commit wireless');
    
    // Reload WiFi
    execAsync('wifi reload').catch(() => {});

    // Mark setup as complete
    await execAsync('touch /etc/pineapple_setup_complete');

    return NextResponse.json({ success: true, message: 'Setup Complete. Router is applying changes.' }, { status: 200 });
  } catch (error: any) {
    return NextResponse.json({ error: 'Setup Failed', details: error.message }, { status: 500 });
  }
}
