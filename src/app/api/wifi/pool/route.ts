import { NextResponse } from 'next/server';
import { exec } from 'child_process';
import util from 'util';
import fs from 'fs';
import path from 'path';

const execAsync = util.promisify(exec);
const POOL_FILE = '/etc/pineapple_ssid_pool.txt';

export async function GET() {
    try {
        if (!fs.existsSync(POOL_FILE)) {
            return NextResponse.json({ ssids: [] });
        }
        const content = fs.readFileSync(POOL_FILE, 'utf8');
        const ssids = content.split('\n').filter(Boolean);
        return NextResponse.json({ ssids });
    } catch (error) {
        return NextResponse.json({ ssids: [] });
    }
}

export async function POST(request: Request) {
    try {
        const { action, ssid } = await request.json();
        let ssids: string[] = [];
        
        if (fs.existsSync(POOL_FILE)) {
            ssids = fs.readFileSync(POOL_FILE, 'utf8').split('\n').filter(Boolean);
        }

        if (action === 'add' && ssid) {
            if (!ssids.includes(ssid)) ssids.push(ssid);
        } else if (action === 'remove' && ssid) {
            ssids = ssids.filter(s => s !== ssid);
        } else if (action === 'clear') {
            ssids = [];
        }

        fs.writeFileSync(POOL_FILE, ssids.join('\n'));
        
        return NextResponse.json({ success: true, ssids });
    } catch (error: any) {
        return NextResponse.json({ error: error.message }, { status: 500 });
    }
}
