# Remove Contact Form Fields and Submit Button

## Goal:
Remove the contact form fields (name, email) and the submit button from the contact page, leaving only the contact details (location, email, phone).

## Changes:
- **src/components/Contact.tsx**:
  - Remove `Button`, `Input` imports from `@/components/ui`.
  - Remove `Send` import from `lucide-react`.
  - Remove `toast` import from `sonner`.
  - Remove `handleSubmit` function.
  - Remove the `<form>` element and all its children (Name input, Email input, Submit button).
  - Update the layout to focus on the contact details. Since the form was in a two-column grid, I'll adjust the grid or center the content to ensure a balanced look.

## Verification:
- Call `validate_build` to ensure the project compiles and runs correctly.
