const Card = ({
  children,
  title,
  subtitle,
  variant = 'default',
  className = '',
  ...props
}) => {
  const baseClasses = 'rounded-2xl border transition-all duration-300';
  
  const variantClasses = {
    default: 'bg-gradient-to-br from-blue-800/30 to-purple-900/30 backdrop-blur-md border-white/10 shadow-lg hover:shadow-xl',
    elevated: 'bg-gradient-to-br from-blue-800/40 to-purple-900/40 backdrop-blur-lg border-blue-400/20 shadow-xl hover:shadow-2xl',
    outline: 'bg-blue-900/20 backdrop-blur-sm border-blue-500/30 shadow-md'
  };
  
  const classes = `${baseClasses} ${variantClasses[variant]} ${className}`;
  
  return (
    <div className={classes} {...props}>
      {(title || subtitle) && (
        <div className="px-6 py-4 border-b border-white/10">
          {title && <h3 className="text-lg font-semibold text-white">{title}</h3>}
          {subtitle && <p className="mt-1 text-sm text-blue-200/80">{subtitle}</p>}
        </div>
      )}
      <div className="p-6">
        {children}
      </div>
    </div>
  );
};

export default Card;