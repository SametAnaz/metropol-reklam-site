import Link from 'next/link';

const variants = { primary: 'work-button--primary', outline: 'work-button--outline' };

export default function Button({ href, variant = 'primary', arrow, className = '', children, ...props }) {
  const Tag = href ? Link : 'button';
  return (
    <Tag {...(href ? { href } : { type: 'button' })} {...props} className={`work-button ${variants[variant] || variants.primary} ${className}`}>
      {children}{arrow && <span aria-hidden="true">→</span>}
    </Tag>
  );
}
