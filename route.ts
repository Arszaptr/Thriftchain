import { NextResponse } from 'next/server';

export async function POST(request: Request) {
  try {
    const body = await request.json();

    // Forward to backend
    const backendResponse = await fetch('http://localhost:8000/products/', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(body),
    });

    if (!backendResponse.ok) {
      throw new Error('Backend error');
    }

    const result = await backendResponse.json();
    return NextResponse.json(result, { status: 201 });
  } catch (error) {
    return NextResponse.json({ error: "Gagal menyimpan produk" }, { status: 500 });
  }
}

export async function GET() {
  try {
    const backendResponse = await fetch('http://localhost:8000/products/');
    if (!backendResponse.ok) {
      throw new Error('Backend error');
    }
    const products = await backendResponse.json();
    return NextResponse.json(products);
  } catch (error) {
    return NextResponse.json({ error: "Gagal mengambil produk" }, { status: 500 });
  }
}