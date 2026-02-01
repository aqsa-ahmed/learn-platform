// @desc    Submit contact form
// @route   POST /api/contact
// @access  Public
export const submitContact = async (req, res, next) => {
  try {
    const { name, email, subject, message } = req.body;

    // Validate required fields
    if (!name || !email || !subject || !message) {
      res.status(400);
      throw new Error('Please provide all required fields: name, email, subject, message');
    }

    // Email validation
    const emailRegex = /^\w+([\.-]?\w+)*@\w+([\.-]?\w+)*(\.\w{2,3})+$/;
    if (!emailRegex.test(email)) {
      res.status(400);
      throw new Error('Please provide a valid email address');
    }

    // Log contact message (in production, send email or save to database)
    console.log('📧 New Contact Form Submission:');
    console.log({
      name,
      email,
      subject,
      message,
      timestamp: new Date().toISOString(),
    });

    // TODO: In production, implement:
    // 1. Send email to admin
    // 2. Save to database
    // 3. Send confirmation email to user

    res.status(201).json({
      status: 'success',
      message: 'Your message has been received. We will get back to you soon!',
      data: {
        name,
        email,
        subject,
        submittedAt: new Date().toISOString(),
      },
    });
  } catch (error) {
    next(error);
  }
};
