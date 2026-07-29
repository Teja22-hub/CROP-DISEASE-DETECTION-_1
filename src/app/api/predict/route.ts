import { NextResponse } from 'next/server';
import { runAIDetection } from '@/lib/aiEngine';

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const { cropId, imageFileUrl } = body;

    if (!cropId || !imageFileUrl) {
      return NextResponse.json(
        { error: 'Missing required parameters: cropId and imageFileUrl' },
        { status: 400 }
      );
    }

    const diagnosisResult = await runAIDetection(cropId, imageFileUrl);
    return NextResponse.json(diagnosisResult, { status: 200 });
  } catch (error: any) {
    return NextResponse.json(
      { error: 'Internal AI Inference Server Error', details: error?.message },
      { status: 500 }
    );
  }
}
