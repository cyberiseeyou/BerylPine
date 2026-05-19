import { NextResponse } from 'next/server';
import { exec } from 'child_process';
import util from 'util';

const execAsync = util.promisify(exec);

export async function POST(request: Request) {
    try {
        const { action } = await request.json();

        if (action === 'start') {
            const { stdout: pids } = await execAsync("pgrep -f harvester.sh").catch(() => ({ stdout: '' }));
            if (pids.trim()) {
                return NextResponse.json({ success: true, message: 'Harvester already running' });
            }

            exec('bash /home/elliot/beryl-pineapple-ui/harvester.sh wlan0 &');
            return NextResponse.json({ success: true, message: 'Harvester STARTED' });
        } else {
            await execAsync("pkill -f harvester.sh").catch(() => {});
            await execAsync("pkill -f 'tcpdump.*probe-req'").catch(() => {});
            return NextResponse.json({ success: true, message: 'Harvester STOPPED' });
        }
    } catch (error: any) {
        return NextResponse.json({ error: error.message }, { status: 500 });
    }
}
