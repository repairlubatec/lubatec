import shekinahLogo from '@/assets/shekinah-logo.png';
import metafitNutriLogo from '@/assets/metafit-nutri-logo.png';
import ruralproLogo from '@/assets/ruralpro-logo.png';
import metafitProLogo from '@/assets/metafit-pro-logo.png';

const iconMap: Record<string, string> = {
  'shekinah': shekinahLogo,
  'metafit-nutri': metafitNutriLogo,
  'ruralpro': ruralproLogo,
  'metafit-pro': metafitProLogo,
};

interface AppIconProps {
  iconName: string;
  className?: string;
  size?: 'sm' | 'md' | 'lg';
}

const AppIcon = ({ iconName, className = '', size = 'md' }: AppIconProps) => {
  const sizeClasses = {
    sm: 'w-8 h-8',
    md: 'w-12 h-12',
    lg: 'w-16 h-16',
  };

  const logo = iconMap[iconName];

  if (!logo) {
    return (
      <div className={`${sizeClasses[size]} ${className} bg-muted rounded-lg flex items-center justify-center`}>
        <span className="text-xs text-muted-foreground">?</span>
      </div>
    );
  }

  return (
    <img
      src={logo}
      alt={iconName}
      className={`${sizeClasses[size]} ${className} rounded-lg object-cover shadow-sm`}
    />
  );
};

export default AppIcon;
