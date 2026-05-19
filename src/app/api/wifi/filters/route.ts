import { NextResponse } from 'next/server';
import { exec } from 'child_process';
import util from 'util';

const execAsync = util.promisify(exec);

export async function GET() {
    try {
        const { stdout: filterType } = await execAsync("uci get wireless.@wifi-iface[1].macfilter").catch(() => ({ stdout: 'disable' }));
        const { stdout: macListStr } = await execAsync("uci get wireless.@wifi-iface[1].maclist").catch(() => ({ stdout: '' }));
        
        const macs = macListStr.trim().split(' ').filter(Boolean);
        return NextResponse.json({ 
            filterType: filterType.trim(), 
            macs 
        });
    } catch (error) {
        return NextResponse.json({ filterType: 'disable', macs: [] });
    }
}

export async function POST(request: Request) {
    try {
        const { action, filterType, mac } = await request.json();

        if (action === 'setType' && filterType) {
            await execAsync(`uci set wireless.@wifi-iface[1].macfilter="${filterType}"`);
        } else if (action === 'add' && mac) {
            await execAsync(`uci add_list wireless.@wifi-iface[1].maclist="${mac}"`);
        } else if (action === 'remove' && mac) {
            await execAsync(`uci del_list wireless.@wifi-iface[1].maclist="${mac}"`);
        }

        await execAsync('uci commit wireless');
        
        return NextResponse.json({ success: true });
    } catch (error: any) {
        return NextResponse.json({ error: error.message }, { status: 500 });
    }
}
