
export function Button({ onClick, isLoading }: { onClick: () => void; isLoading: boolean }) {
  return (
    <button type="button" onClick={onClick} disabled={isLoading}>
      {isLoading ? 'Calling API...' : 'Click me'}
    </button>
  );
}