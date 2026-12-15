import { NextResponse } from 'next/server';

interface ContactPayload {
  name?: string;
  contact?: string;
  subject?: string;
  message?: string;
  lang?: 'fr' | 'en';
}

export async function POST(request: Request) {
  try {
    const body = (await request.json()) as ContactPayload;
    const lang = body.lang === 'en' ? 'en' : 'fr';
    const name = typeof body.name === 'string' ? body.name.trim() : '';
    const contact = typeof body.contact === 'string' ? body.contact.trim() : '';
    const subject = typeof body.subject === 'string' ? body.subject.trim() : '';
    const message = typeof body.message === 'string' ? body.message.trim() : '';

    if (name.length < 2) {
      return NextResponse.json(
        {
          error:
            lang === 'en'
              ? 'Please enter your full name.'
              : 'Veuillez indiquer votre nom complet.',
        },
        { status: 400 }
      );
    }

    const isEmail = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(contact);
    const isPhone = /^[0-9+\s().-]{7,20}$/.test(contact);
    if (!isEmail && !isPhone) {
      return NextResponse.json(
        {
          error:
            lang === 'en'
              ? 'Please provide a valid email address or phone number.'
              : 'Veuillez saisir une adresse e-mail ou un téléphone valide.',
        },
        { status: 400 }
      );
    }

    if (message.length < 10) {
      return NextResponse.json(
        {
          error:
            lang === 'en'
              ? 'Your message must be at least 10 characters long.'
              : 'Votre message doit contenir au moins 10 caractères.',
        },
        { status: 400 }
      );
    }

    return NextResponse.json(
      {
        ok: true,
        confirmation:
          lang === 'en'
            ? `Thank you ${name}, your inquiry${subject ? ` (${subject})` : ''} has been received by pam.`
            : `Merci ${name}, votre message${subject ? ` (${subject})` : ''} a bien été transmis à l'équipe pam.`,
      },
      { status: 200 }
    );
  } catch {
    return NextResponse.json(
      { error: 'Invalid request payload.' },
      { status: 400 }
    );
  }
}
