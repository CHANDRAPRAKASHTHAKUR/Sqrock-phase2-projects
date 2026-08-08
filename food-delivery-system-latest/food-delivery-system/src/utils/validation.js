// Centralized validation logic - keeping it separate from the component
// means the same rules can be reused elsewhere (e.g. a future signup form)
// and the component file stays focused on rendering, not business rules.

export function validateOrderForm(formData) {
  const errors = {};

  if (!formData.name.trim()) {
    errors.name = "Name is required";
  } else if (formData.name.trim().length < 3) {
    errors.name = "Name must be at least 3 characters";
  }

  if (!formData.phone.trim()) {
    errors.phone = "Phone number is required";
  } else if (!/^\d{10}$/.test(formData.phone.trim())) {
    errors.phone = "Enter a valid 10-digit phone number";
  }

  if (!formData.address.trim()) {
    errors.address = "Delivery address is required";
  } else if (formData.address.trim().length < 10) {
    errors.address = "Please enter a complete address";
  }

  return errors;
}
