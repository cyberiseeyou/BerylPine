import { NextResponse } from 'next/server';
import { exec } from 'child_process';
import util from 'util';
import fs from 'fs';

const execAsync = util.promisify(exec);

export async function GET() {
  try {
    const isSetup = fs.existsSync('/etc/pineapple_setup_complete');
    
    const { stdout: uptimeStr } = await execAsync('uptime');
    let clientsStr = 'No clients file found';
    
    try {
      const { stdout } = await execAsync('cat /tmp/dhcp.leases');
      clientsStr = stdout;
    } catch (e) {
      try {
        const { stdout } = await execAsync('ip neigh');
        clientsStr = stdout;
      } catch (e2) {
        clientsStr = 'Could not retrieve clients.';
      }
    }

    return NextResponse.json({ 
      isSetup,
      output: `Uptime: ${uptimeStr.trim()}`,
      clients: clientsStr.trim() || 'No clients connected.'
    }, { status: 200 });
  } catch (error: any) {
    return NextResponse.json(
      { error: 'Failed to retrieve status', details: error.message },
      { status: 500 }
    );
  }
}
