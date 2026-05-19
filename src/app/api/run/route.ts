import { NextResponse } from 'next/server';
import { exec } from 'child_process';
import util from 'util';

const execAsync = util.promisify(exec);

export async function POST(request: Request) {
  try {
    const { command } = await request.json();

    if (!command) {
      return NextResponse.json({ error: 'No command provided' }, { status: 400 });
    }

    const { stdout, stderr } = await execAsync(command);

    return NextResponse.json({ stdout, stderr }, { status: 200 });
  } catch (error: any) {
    return NextResponse.json(
      { error: 'Failed to execute command', details: error.message },
      { status: 500 }
    );
  }
}
