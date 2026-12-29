import {
  Button,
  Icon,
  Menu,
  MenuItem,
  MenuSection,
  MenuSeparator,
  MenuTrigger,
  Row,
  Text,
} from '@umami/react-zen';
import { ArrowRight } from 'lucide-react';
import type { Key } from 'react';
import { IconLabel } from '@/components/common/IconLabel';
import { useLoginQuery, useMessages, useMobile, useNavigation } from '@/components/hooks';
import { ChevronRight, User, Users } from '@/components/icons';
import { LAST_TEAM_CONFIG } from '@/lib/constants';
import { removeItem } from '@/lib/storage';

export function TeamsButton() {
  const { user } = useLoginQuery();
  const { t, labels } = useMessages();
  const { teamId, router } = useNavigation();
  const { isPhone } = useMobile();
  const team = user?.teams?.find(({ id }) => id === teamId);
  const selectedKeys = new Set([teamId || 'user']);
  const label = teamId ? team?.name : user.username;

  const cloudMode = !!process.env.cloudMode;

  const getUrl = (url: string) => {
    return cloudMode ? `${process.env.cloudUrl}${url}` : url;
  };

  const handleNavigate = (url: string) => {
    if (cloudMode) {
      window.location.href = url;
    } else {
      router.push(url);
    }
  };

  const handleAction = async (key: Key) => {
    if (key === 'user') {
      removeItem(LAST_TEAM_CONFIG);
      if (cloudMode) {
        window.location.href = '/';
      } else {
        router.push('/');
      }
    }
  };

  return (
    <MenuTrigger>
      <Button
        variant="quiet"
        style={{
          height: 32,
          padding: '0 10px',
          borderRadius: 7,
          background: '#fffdf9',
          border: '1px solid rgba(31, 28, 25, 0.16)',
          color: '#1f1c19',
          display: 'inline-flex',
          alignItems: 'center',
          gap: 8,
          boxShadow: '0 1px 2px rgba(31, 28, 25, 0.04)',
        }}
      >
        <Row alignItems="center" gap="2" maxWidth={isPhone ? '140px' : '220px'}>
          <Icon size="sm">{teamId ? <Users /> : <User />}</Icon>
          <Text truncate weight="bold" style={{ fontSize: 12.5 }}>
            {label}
          </Text>
        </Row>
        <Icon rotate={90} size="xs" color="muted">
          <ChevronRight />
        </Icon>
      </Button>
      <Menu
        className="min-w-[230px]"
        selectionMode="single"
        selectedKeys={selectedKeys}
        style={{
          background: '#fffdf9',
          border: '1px solid rgba(31, 28, 25, 0.12)',
          borderRadius: 10,
          boxShadow: '0 10px 28px rgba(31, 28, 25, 0.1)',
        }}
      >
        <MenuSection title={t(labels.myAccount)}>
          <MenuItem id="user" onAction={handleAction}>
            <IconLabel icon={<User />} label={user.username} />
          </MenuItem>
        </MenuSection>
        <MenuSeparator />
        <MenuSection title={t(labels.teams)}>
          {user?.teams?.map(({ id, name, billingStatus }) => (
            <MenuItem
              key={id}
              id={id}
              onAction={() => handleNavigate(getUrl(`/teams/${id}`))}
              style={billingStatus === 'past_due' ? { opacity: 0.5 } : undefined}
            >
              <IconLabel icon={<Users />}>
                <Text wrap="nowrap">{name}</Text>
              </IconLabel>
            </MenuItem>
          ))}
          <MenuSeparator />
          <MenuItem id="manage-teams" onAction={() => handleNavigate(getUrl('/settings/teams'))}>
            <Row alignItems="center" justifyContent="space-between" gap width="100%">
              <Text align="center">Manage teams</Text>
              <Icon>
                <ArrowRight />
              </Icon>
            </Row>
          </MenuItem>
        </MenuSection>
      </Menu>
    </MenuTrigger>
  );
}
