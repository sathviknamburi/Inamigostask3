/* ==========================================================================
   BRIGHT FUTURE FOUNDATION - FORMS VALIDATION & PROCESSING
   ========================================================================== */

document.addEventListener('DOMContentLoaded', () => {
  initVolunteerForm();
  initContactForm();
  initNewsletterForm();
  initDonationForm();
});

/**
 * Common validation helper functions
 */
const validators = {
  isValidEmail(email) {
    const re = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;
    return re.test(String(email).toLowerCase().trim());
  },
  isValidPhone(phone) {
    const re = /^[+]?[0-9\s-]{10,14}$/;
    return re.test(String(phone).replace(/\s/g, ''));
  },
  isValidUrl(url) {
    if (!url) return true; // optional field
    try {
      new URL(url);
      return true;
    } catch (_) {
      return false;
    }
  }
};

/**
 * Marks field as valid/invalid
 */
function setFieldState(field, isValid) {
  if (isValid) {
    field.classList.remove('invalid');
  } else {
    field.classList.add('invalid');
  }
}

/**
 * Real-time field validation attachment
 */
function attachRealtimeValidation(field, validationFn) {
  ['blur', 'input'].forEach(evt => {
    field.addEventListener(evt, () => {
      setFieldState(field, validationFn(field));
    });
  });
}

/* ==========================================================================
   VOLUNTEER REGISTRATION FORM
   ========================================================================== */
function initVolunteerForm() {
  const form = document.getElementById('volunteer-form');
  if (!form) return;

  const fields = {
    name: document.getElementById('vol-name'),
    email: document.getElementById('vol-email'),
    phone: document.getElementById('vol-phone'),
    city: document.getElementById('vol-city'),
    role: document.getElementById('vol-role'),
    hours: document.getElementById('vol-hours'),
    bio: document.getElementById('vol-bio'),
    linkedin: document.getElementById('vol-linkedin'),
    terms: document.getElementById('vol-terms')
  };

  // Availability checkboxes validation helper
  const getAvailabilitySelected = () => {
    const checked = form.querySelectorAll('input[name="availability"]:checked');
    return checked.length > 0;
  };

  // Attach real-time validation rules
  attachRealtimeValidation(fields.name, (f) => f.value.trim().length >= 2);
  attachRealtimeValidation(fields.email, (f) => validators.isValidEmail(f.value));
  attachRealtimeValidation(fields.phone, (f) => validators.isValidPhone(f.value));
  attachRealtimeValidation(fields.city, (f) => f.value.trim().length >= 2);
  attachRealtimeValidation(fields.role, (f) => f.value !== "");
  attachRealtimeValidation(fields.hours, (f) => f.value !== "");
  attachRealtimeValidation(fields.bio, (f) => f.value.trim().length >= 10 && f.value.trim().length <= 200);
  attachRealtimeValidation(fields.linkedin, (f) => validators.isValidUrl(f.value));
  
  fields.terms.addEventListener('change', () => {
    setFieldState(fields.terms, fields.terms.checked);
  });

  form.addEventListener('submit', (e) => {
    e.preventDefault();

    const isNameValid = fields.name.value.trim().length >= 2;
    const isEmailValid = validators.isValidEmail(fields.email.value);
    const isPhoneValid = validators.isValidPhone(fields.phone.value);
    const isCityValid = fields.city.value.trim().length >= 2;
    const isRoleValid = fields.role.value !== "";
    const isHoursValid = fields.hours.value !== "";
    const isBioValid = fields.bio.value.trim().length >= 10 && fields.bio.value.trim().length <= 200;
    const isLinkedinValid = validators.isValidUrl(fields.linkedin.value);
    const isTermsValid = fields.terms.checked;
    const isAvailabilityValid = getAvailabilitySelected();

    setFieldState(fields.name, isNameValid);
    setFieldState(fields.email, isEmailValid);
    setFieldState(fields.phone, isPhoneValid);
    setFieldState(fields.city, isCityValid);
    setFieldState(fields.role, isRoleValid);
    setFieldState(fields.hours, isHoursValid);
    setFieldState(fields.bio, isBioValid);
    setFieldState(fields.linkedin, isLinkedinValid);
    setFieldState(fields.terms, isTermsValid);

    // Availability validation error container toggle
    const availabilityError = document.getElementById('vol-availability-error');
    if (availabilityError) {
      availabilityError.style.display = isAvailabilityValid ? 'none' : 'block';
    }

    const formIsValid = isNameValid && isEmailValid && isPhoneValid && isCityValid &&
                        isRoleValid && isHoursValid && isBioValid && isLinkedinValid &&
                        isTermsValid && isAvailabilityValid;

    const successAlert = document.getElementById('vol-success-alert');
    const errorAlert = document.getElementById('vol-error-alert');

    if (formIsValid) {
      if (successAlert) {
        successAlert.innerText = `Registration successful! Welcome to the team, ${fields.name.value}. We will email you the onboarding details shortly.`;
        successAlert.style.display = 'block';
        if (errorAlert) errorAlert.style.display = 'none';
        
        // Reset form and scroll to success banner
        form.reset();
        successAlert.scrollIntoView({ behavior: 'smooth', block: 'center' });
        
        // Hide success alert after 8 seconds
        setTimeout(() => {
          successAlert.style.display = 'none';
        }, 8000);
      }
    } else {
      if (errorAlert) {
        errorAlert.innerText = "Please fix the highlighted errors and accept terms before submitting.";
        errorAlert.style.display = 'block';
        if (successAlert) successAlert.style.display = 'none';
        errorAlert.scrollIntoView({ behavior: 'smooth', block: 'center' });
      }
    }
  });

  // Reset button action
  form.addEventListener('reset', () => {
    Object.values(fields).forEach(f => f.classList.remove('invalid'));
    const availabilityError = document.getElementById('vol-availability-error');
    if (availabilityError) availabilityError.style.display = 'none';
    const successAlert = document.getElementById('vol-success-alert');
    const errorAlert = document.getElementById('vol-error-alert');
    if (successAlert) successAlert.style.display = 'none';
    if (errorAlert) errorAlert.style.display = 'none';
  });
}

/* ==========================================================================
   CONTACT US FORM
   ========================================================================== */
function initContactForm() {
  const form = document.getElementById('contact-form');
  if (!form) return;

  const fields = {
    name: document.getElementById('con-name'),
    email: document.getElementById('con-email'),
    phone: document.getElementById('con-phone'),
    subject: document.getElementById('con-subject'),
    message: document.getElementById('con-message')
  };

  // Attach validations
  attachRealtimeValidation(fields.name, (f) => f.value.trim().length >= 2);
  attachRealtimeValidation(fields.email, (f) => validators.isValidEmail(f.value));
  attachRealtimeValidation(fields.phone, (f) => f.value === "" || validators.isValidPhone(f.value)); // optional phone
  attachRealtimeValidation(fields.subject, (f) => f.value !== "");
  attachRealtimeValidation(fields.message, (f) => f.value.trim().length >= 10 && f.value.trim().length <= 500);

  form.addEventListener('submit', (e) => {
    e.preventDefault();

    const isNameValid = fields.name.value.trim().length >= 2;
    const isEmailValid = validators.isValidEmail(fields.email.value);
    const isPhoneValid = fields.phone.value === "" || validators.isValidPhone(fields.phone.value);
    const isSubjectValid = fields.subject.value !== "";
    const isMessageValid = fields.message.value.trim().length >= 10 && fields.message.value.trim().length <= 500;

    setFieldState(fields.name, isNameValid);
    setFieldState(fields.email, isEmailValid);
    setFieldState(fields.phone, isPhoneValid);
    setFieldState(fields.subject, isSubjectValid);
    setFieldState(fields.message, isMessageValid);

    const formIsValid = isNameValid && isEmailValid && isPhoneValid && isSubjectValid && isMessageValid;
    const successAlert = document.getElementById('con-success-alert');
    const errorAlert = document.getElementById('con-error-alert');

    if (formIsValid) {
      if (successAlert) {
        successAlert.innerText = "Message sent successfully! We'll contact you soon within 24 hours.";
        successAlert.style.display = 'block';
        if (errorAlert) errorAlert.style.display = 'none';
        
        form.reset();
        successAlert.scrollIntoView({ behavior: 'smooth', block: 'center' });
        
        setTimeout(() => {
          successAlert.style.display = 'none';
        }, 8000);
      }
    } else {
      if (errorAlert) {
        errorAlert.innerText = "Please resolve the errors highlighted in red before sending your message.";
        errorAlert.style.display = 'block';
        if (successAlert) successAlert.style.display = 'none';
        errorAlert.scrollIntoView({ behavior: 'smooth', block: 'center' });
      }
    }
  });

  form.addEventListener('reset', () => {
    Object.values(fields).forEach(f => f.classList.remove('invalid'));
    const successAlert = document.getElementById('con-success-alert');
    const errorAlert = document.getElementById('con-error-alert');
    if (successAlert) successAlert.style.display = 'none';
    if (errorAlert) errorAlert.style.display = 'none';
  });
}

/* ==========================================================================
   FOOTER NEWSLETTER SIGNUP
   ========================================================================== */
function initNewsletterForm() {
  const forms = document.querySelectorAll('.footer-subscribe-form, .newsletter-banner-form');
  
  forms.forEach(form => {
    const input = form.querySelector('input[type="email"]');
    if (!input) return;

    form.addEventListener('submit', (e) => {
      e.preventDefault();
      
      const email = input.value;
      if (validators.isValidEmail(email)) {
        alert(`Thank you for subscribing to our newsletter! We'll keep you updated at ${email}.`);
        input.value = '';
      } else {
        alert('Please enter a valid email address.');
      }
    });
  });
}

/* ==========================================================================
   DONATION GATEWAY SIMULATION
   ========================================================================== */
function initDonationForm() {
  const form = document.getElementById('donation-form');
  if (!form) return;

  const amountButtons = document.querySelectorAll('.amount-btn');
  const customAmountInput = document.getElementById('custom-amount');
  const paymentMethods = document.querySelectorAll('.payment-method-card');
  const donationValueField = document.getElementById('donation-value');
  const paymentMethodField = document.getElementById('payment-method-val');

  const fields = {
    name: document.getElementById('don-name'),
    email: document.getElementById('don-email'),
    phone: document.getElementById('don-phone')
  };

  // Amount selections toggling
  amountButtons.forEach(btn => {
    btn.addEventListener('click', () => {
      amountButtons.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      customAmountInput.value = '';
      donationValueField.value = btn.dataset.amount;
    });
  });

  customAmountInput.addEventListener('input', () => {
    amountButtons.forEach(b => b.classList.remove('active'));
    let val = parseFloat(customAmountInput.value);
    if (!isNaN(val) && val > 0) {
      donationValueField.value = val;
    } else {
      donationValueField.value = '0';
    }
  });

  // Payment method toggles
  paymentMethods.forEach(card => {
    card.addEventListener('click', () => {
      paymentMethods.forEach(c => c.classList.remove('active'));
      card.classList.add('active');
      paymentMethodField.value = card.dataset.method;

      // Toggle CC detail fields display if CC method selected
      const ccGroup = document.getElementById('cc-details-group');
      if (ccGroup) {
        ccGroup.style.display = card.dataset.method === 'card' ? 'grid' : 'none';
      }
    });
  });

  // Attach validations
  attachRealtimeValidation(fields.name, (f) => f.value.trim().length >= 2);
  attachRealtimeValidation(fields.email, (f) => validators.isValidEmail(f.value));
  attachRealtimeValidation(fields.phone, (f) => validators.isValidPhone(f.value));

  form.addEventListener('submit', (e) => {
    e.preventDefault();

    const amt = parseFloat(donationValueField.value);
    const method = paymentMethodField.value;
    const isAmtValid = !isNaN(amt) && amt >= 10;
    
    const isNameValid = fields.name.value.trim().length >= 2;
    const isEmailValid = validators.isValidEmail(fields.email.value);
    const isPhoneValid = validators.isValidPhone(fields.phone.value);

    setFieldState(fields.name, isNameValid);
    setFieldState(fields.email, isEmailValid);
    setFieldState(fields.phone, isPhoneValid);

    // CC details additional checks if selected
    let isCcValid = true;
    if (method === 'card') {
      const ccNum = document.getElementById('don-cc-number');
      const ccExp = document.getElementById('don-cc-exp');
      const ccCvv = document.getElementById('don-cc-cvv');

      const isCcNumOk = ccNum.value.replace(/\s/g, '').length === 16;
      const isCcExpOk = ccExp.value.match(/^(0[1-9]|1[0-2])\/?([0-9]{2})$/) !== null;
      const isCcCvvOk = ccCvv.value.length === 3;

      setFieldState(ccNum, isCcNumOk);
      setFieldState(ccExp, isCcExpOk);
      setFieldState(ccCvv, isCcCvvOk);

      isCcValid = isCcNumOk && isCcExpOk && isCcCvvOk;
    }

    const successAlert = document.getElementById('don-success-alert');
    const errorAlert = document.getElementById('don-error-alert');

    if (!isAmtValid) {
      if (errorAlert) {
        errorAlert.innerText = "Please select or enter a valid donation amount (minimum ₹10).";
        errorAlert.style.display = 'block';
        if (successAlert) successAlert.style.display = 'none';
        errorAlert.scrollIntoView({ behavior: 'smooth', block: 'center' });
      }
      return;
    }

    const formIsValid = isNameValid && isEmailValid && isPhoneValid && isCcValid;

    if (formIsValid) {
      if (successAlert) {
        successAlert.innerText = `Thank you, ${fields.name.value}! Your donation of ₹${amt} via ${method.toUpperCase()} has been simulated successfully. Tax exemption receipt (Section 80G) will be sent to ${fields.email.value}.`;
        successAlert.style.display = 'block';
        if (errorAlert) errorAlert.style.display = 'none';

        form.reset();
        donationValueField.value = '500'; // Default
        paymentMethodField.value = 'card';
        amountButtons.forEach(b => {
          b.classList.remove('active');
          if (b.dataset.amount === '500') b.classList.add('active');
        });
        const ccGroup = document.getElementById('cc-details-group');
        if (ccGroup) ccGroup.style.display = 'grid';

        successAlert.scrollIntoView({ behavior: 'smooth', block: 'center' });
        setTimeout(() => {
          successAlert.style.display = 'none';
        }, 10000);
      }
    } else {
      if (errorAlert) {
        errorAlert.innerText = "Please fill in all details correctly and complete card details if using card payment.";
        errorAlert.style.display = 'block';
        if (successAlert) successAlert.style.display = 'none';
        errorAlert.scrollIntoView({ behavior: 'smooth', block: 'center' });
      }
    }
  });
}
