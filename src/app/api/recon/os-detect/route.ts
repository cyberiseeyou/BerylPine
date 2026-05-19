import { NextResponse } from 'next/server';
import { exec } from 'child_process';
import util from 'util';

const execAsync = util.promisify(exec);

export async function POST(request: Request) {
  try {
    const { ip } = await request.json();

    if (!ip) {
      return NextResponse.json({ error: 'IP address is required' }, { status: 400 });
    }

    const { stdout, stderr } = await execAsync(`nmap -O --osscan-guess -T4 ${ip}`);

    const osLines = stdout.split('\n').filter(line => line.includes('OS details:') || line.includes('Running:'));
    const osResult = osLines.length > 0 ? osLines.join(', ') : 'OS could not be determined. (Try scanning while the device is more active)';

    return NextResponse.json({ 
        success: true, 
        os: osResult,
        fullOutput: stdout 
    }, { status: 200 });
    
  } catch (error: any) {
    return NextResponse.json({ 
        error: 'Nmap Scan Failed', 
        details: error.message 
    }, { status: 500 });
  }
}
