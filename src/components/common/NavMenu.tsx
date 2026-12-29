import { Column, Heading, Row, Text, Tooltip, TooltipTrigger } from '@umami/react-zen';
import { IconLabel } from '@/components/common/IconLabel';
import Link from '@/components/common/Link';

interface NavMenuData {
  id: string;
  label: string;
  icon?: any;
  path: string;
}

interface NavMenuItems {
  label?: string;
  items: NavMenuData[];
}

export interface NavMenuProps {
  items: NavMenuItems[];
  title?: string;
  selectedKey?: string;
  allowMinimize?: boolean;
  isCollapsed?: boolean;
  onItemClick?: () => void;
}

export function NavMenu({
  items = [],
  title,
  selectedKey,
  allowMinimize,
  isCollapsed = false,
  onItemClick,
  ...props
}: NavMenuProps) {
  const renderItems = (items: NavMenuData[]) => {
    return items?.map(({ id, label, icon, path }) => {
      const isSelected = selectedKey === id;
      const row = (
        <Row
          padding
          borderRadius
          alignItems="center"
          justifyContent={isCollapsed ? 'center' : undefined}
          hover={{ backgroundColor: 'surface-sunken' }}
          backgroundColor={isSelected ? 'surface-sunken' : undefined}
        >
          <IconLabel icon={icon}>
            {!isCollapsed && <Text weight={isSelected ? 'bold' : 'normal'}>{label}</Text>}
          </IconLabel>
        </Row>
      );

      return (
        <Link key={id} href={path} onClick={onItemClick}>
          {isCollapsed ? (
            <TooltipTrigger delay={0}>
              {row}
              <Tooltip placement="right">{label}</Tooltip>
            </TooltipTrigger>
          ) : (
            row
          )}
        </Link>
      );
    });
  };

  return (
    <Column gap justifyContent="space-between" position="sticky">
      {title && !isCollapsed && (
        <Row padding>
          <Heading size="lg">{title}</Heading>
        </Row>
      )}
      <Column gap="3" {...props}>
        {items?.map(({ label, items }, index) => {
          if (label) {
            return (
              <Column key={`${label}${index}`} gap="1" minHeight="40px">
                {!isCollapsed && (
                  <Row paddingX="3" marginTop="2">
                    <Text weight="bold">{label}</Text>
                  </Row>
                )}
                {renderItems(items)}
              </Column>
            );
          }
          return null;
        })}
      </Column>
    </Column>
  );
}
