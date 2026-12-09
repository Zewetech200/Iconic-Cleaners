export default async function handler(req, res) {
    if (req.method !== 'POST') {
        return res.status(405).json({ error: 'Method not allowed' });
    }

    const { name, email, service, message } = req.body || {};

    if (!name || !email || !message) {
        return res.status(400).json({ error: 'Please fill in all required fields.' });
    }

    if (!/^\S+@\S+\.\S+$/.test(email)) {
        return res.status(400).json({ error: 'Please enter a valid email address.' });
    }

    const resendApiKey = process.env.RESEND_API_KEY;
    const toEmail = process.env.CONTACT_TO_EMAIL || 'info@iconiccleaning.com';

    if (resendApiKey) {
        try {
            const response = await fetch('https://api.resend.com/emails', {
                method: 'POST',
                headers: {
                    Authorization: `Bearer ${resendApiKey}`,
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify({
                    from: 'Iconic Cleaning Website <onboarding@resend.dev>',
                    to: [toEmail],
                    reply_to: email,
                    subject: `New Quote Request: ${service || 'General Inquiry'} from ${name}`,
                    text: `Name: ${name}\nEmail: ${email}\nService: ${service || 'Not specified'}\n\nMessage:\n${message}`,
                }),
            });

            if (!response.ok) {
                const errText = await response.text();
                console.error('Resend API error:', errText);
                return res.status(502).json({ error: 'Failed to send email. Please try again or call us directly.' });
            }
        } catch (err) {
            console.error('Email send error:', err);
            return res.status(500).json({ error: 'Server error while sending message.' });
        }
    } else {
        console.log('Contact form submission (RESEND_API_KEY not set):', { name, email, service, message });
    }

    return res.status(200).json({
        success: true,
        message: 'Thank you! Your message has been received. We will get back to you shortly.',
    });
}
