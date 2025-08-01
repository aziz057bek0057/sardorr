import { render, screen, fireEvent } from '@testing-library/react';
import BookingForm from './BookingForm';

test('shows validation errors on empty submit', () => {
  render(<BookingForm onSubmit={() => {}} />);
  fireEvent.click(screen.getByText(/Jo'natish/i));
  expect(screen.getByText(/Ism majburiy/i)).toBeInTheDocument();
  expect(screen.getByText(/Sana tanlang/i)).toBeInTheDocument();
});