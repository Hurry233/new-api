/*
Copyright (C) 2025 QuantumNous

This program is free software: you can redistribute it and/or modify
it under the terms of the GNU Affero General Public License as
published by the Free Software Foundation, either version 3 of the
License, or (at your option) any later version.

This program is distributed in the hope that it will be useful,
but WITHOUT ANY WARRANTY; without even the implied warranty of
MERCHANTABILITY or FITNESS FOR A PARTICULAR PURPOSE. See the
GNU Affero General Public License for more details.

You should have received a copy of the GNU Affero General Public License
along with this program. If not, see <https://www.gnu.org/licenses/>.

For commercial licensing, please contact support@quantumnous.com
*/

import React, { useEffect, useMemo, useState } from 'react';
import { Sidebar, SidebarBody, SidebarLink } from '@/components/ui/sidebar';
import { useTranslation } from 'react-i18next';
import { useLocation } from 'react-router-dom';
import { useIsMobile } from '../../hooks/common/useIsMobile';
import { useSidebarCollapsed } from '../../hooks/common/useSidebarCollapsed';
import { useSidebar as useSidebarModules } from '../../hooks/common/useSidebar';
import { getLucideIcon } from '../../helpers/render';
import { isAdmin, isRoot, showError } from '../../helpers';
import { cn } from '@/lib/utils';

const routerMap = {
  home: '/',
  channel: '/console/channel',
  token: '/console/token',
  redemption: '/console/redemption',
  topup: '/console/topup',
  user: '/console/user',
  log: '/console/log',
  midjourney: '/console/midjourney',
  setting: '/console/setting',
  about: '/about',
  detail: '/console',
  pricing: '/pricing',
  task: '/console/task',
  models: '/console/models',
  playground: '/console/playground',
  personal: '/console/personal',
};

const NewSidebar = ({
  onNavigate = () => {},
  mobileOpen = false,
  onMobileToggle = () => {},
}) => {
  const { t } = useTranslation();
  const isMobile = useIsMobile();
  const location = useLocation();
  const [collapsed, , setCollapsed] = useSidebarCollapsed();

  const [desktopOpen, setDesktopOpen] = useState(!collapsed);

  const effectiveOpen = isMobile ? mobileOpen : desktopOpen;

  const {
    isModuleVisible,
    hasSectionVisibleModules,
    loading: sidebarLoading,
  } = useSidebarModules();

  const [selectedKey, setSelectedKey] = useState('home');
  const [chatItems, setChatItems] = useState([]);
  const [routerMapState, setRouterMapState] = useState(routerMap);

  const handleSetOpen = (value) => {
    if (isMobile) {
      onMobileToggle(value);
    } else {
      setDesktopOpen(value);
      setCollapsed(!value);
    }
  };

  useEffect(() => {
    if (!isMobile) {
      setDesktopOpen(!collapsed);
    }
  }, [collapsed, isMobile]);

  useEffect(() => {
    if (!isMobile) {
      document.documentElement.style.setProperty(
        '--sidebar-current-width',
        desktopOpen ? '300px' : '60px'
      );
      document.body.classList.toggle('sidebar-collapsed', !desktopOpen);
    } else {
      document.documentElement.style.setProperty('--sidebar-current-width', '0px');
      if (mobileOpen) {
        document.body.classList.remove('sidebar-collapsed');
      } else {
        document.body.classList.add('sidebar-collapsed');
      }
    }
  }, [desktopOpen, isMobile, mobileOpen]);

  const workspaceItems = useMemo(() => {
    const items = [
      {
        text: t('数据看板'),
        itemKey: 'detail',
        to: '/console',
      },
      {
        text: t('令牌管理'),
        itemKey: 'token',
        to: '/console/token',
      },
      {
        text: t('使用日志'),
        itemKey: 'log',
        to: '/console/log',
      },
      {
        text: t('绘图日志'),
        itemKey: 'midjourney',
        to: '/console/midjourney',
      },
      {
        text: t('任务日志'),
        itemKey: 'task',
        to: '/console/task',
      },
    ];

    return items.filter((item) => isModuleVisible('console', item.itemKey));
  }, [t, isModuleVisible]);

  const financeItems = useMemo(() => {
    const items = [
      {
        text: t('钱包管理'),
        itemKey: 'topup',
        to: '/console/topup',
      },
      {
        text: t('个人设置'),
        itemKey: 'personal',
        to: '/console/personal',
      },
    ];

    return items.filter((item) => isModuleVisible('personal', item.itemKey));
  }, [t, isModuleVisible]);

  const adminItems = useMemo(() => {
    if (!isAdmin()) return [];

    const items = [
      {
        text: t('渠道管理'),
        itemKey: 'channel',
        to: '/console/channel',
      },
      {
        text: t('模型管理'),
        itemKey: 'models',
        to: '/console/models',
      },
      {
        text: t('兑换码管理'),
        itemKey: 'redemption',
        to: '/console/redemption',
      },
      {
        text: t('用户管理'),
        itemKey: 'user',
        to: '/console/user',
      },
      {
        text: t('系统设置'),
        itemKey: 'setting',
        to: '/console/setting',
      },
    ];

    return items.filter((item) => {
      if (item.itemKey === 'setting' && !isRoot()) return false;
      return isModuleVisible('admin', item.itemKey);
    });
  }, [t, isModuleVisible]);

  const chatMenuItems = useMemo(() => {
    const items = [
      {
        text: t('操练场'),
        itemKey: 'playground',
        to: '/console/playground',
      },
      ...chatItems,
    ];

    return items.filter((item) => isModuleVisible('chat', item.itemKey));
  }, [chatItems, t, isModuleVisible]);

  const updateRouterMapWithChats = (chats) => {
    const newRouterMap = { ...routerMap };

    if (Array.isArray(chats) && chats.length > 0) {
      for (let i = 0; i < chats.length; i++) {
        newRouterMap['chat' + i] = '/console/chat/' + i;
      }
    }

    setRouterMapState(newRouterMap);
    return newRouterMap;
  };

  useEffect(() => {
    let chats = localStorage.getItem('chats');
    if (chats) {
      try {
        chats = JSON.parse(chats);
        if (Array.isArray(chats)) {
          let chatItemsArr = [];
          for (let i = 0; i < chats.length; i++) {
            let shouldSkip = false;
            let chat = {};
            for (let key in chats[i]) {
              let link = chats[i][key];
              if (typeof link !== 'string') continue;
              if (link.startsWith('fluent')) {
                shouldSkip = true;
                break;
              }
              chat.text = key;
              chat.itemKey = 'chat' + i;
              chat.to = '/console/chat/' + i;
            }
            if (shouldSkip || !chat.text) continue;
            chatItemsArr.push(chat);
          }
          setChatItems(chatItemsArr);
          updateRouterMapWithChats(chats);
        }
      } catch (e) {
        showError('聊天数据解析失败');
      }
    }
  }, []);

  useEffect(() => {
    const currentPath = location.pathname;
    let matchingKey = Object.keys(routerMapState).find(
      (key) => routerMapState[key] === currentPath
    );

    if (!matchingKey && currentPath.startsWith('/console/chat/')) {
      const chatIndex = currentPath.split('/').pop();
      if (!isNaN(chatIndex)) {
        matchingKey = 'chat' + chatIndex;
      } else {
        matchingKey = 'chat';
      }
    }

    if (matchingKey) {
      setSelectedKey(matchingKey);
    }
  }, [location.pathname, routerMapState]);

  const handleNavigate = () => {
    if (isMobile) {
      onMobileToggle(false);
    }
    onNavigate();
  };

  const renderNavItem = (item) => {
    const isActive = selectedKey === item.itemKey;
    return (
      <SidebarLink
        key={item.itemKey}
        link={{
          label: item.text,
          href: item.to,
          icon: getLucideIcon(item.itemKey, isActive),
        }}
        className={cn(
          'px-3 py-2 rounded-lg transition-colors',
          isActive &&
            'bg-blue-50 dark:bg-blue-900/30 text-blue-600 dark:text-blue-400'
        )}
        onClick={handleNavigate}
      />
    );
  };

  const renderSection = (title, items) => {
    if (items.length === 0) return null;
    return (
      <div className='mb-4'>
        {effectiveOpen && title && (
          <div className='px-3 mb-2 text-xs font-semibold text-gray-500 dark:text-gray-400 uppercase tracking-wider'>
            {title}
          </div>
        )}
        <div className='space-y-1'>{items.map((item) => renderNavItem(item))}</div>
      </div>
    );
  };

  if (sidebarLoading) {
    return (
      <div className='h-full w-full bg-neutral-100 dark:bg-neutral-800 p-4 space-y-4'>
        {Array.from({ length: 6 }).map((_, idx) => (
          <div
            key={idx}
            className='h-10 rounded-lg bg-neutral-200 dark:bg-neutral-700 animate-pulse'
          ></div>
        ))}
      </div>
    );
  }

  return (
    <Sidebar open={effectiveOpen} setOpen={handleSetOpen}>
      <SidebarBody className='justify-between gap-4'>
        <div className='flex flex-col flex-1 overflow-y-auto overflow-x-hidden'>
          {/* Logo placeholder - you can customize this */}
          <div className='mb-6'>
            {effectiveOpen ? (
              <div className='px-3 text-lg font-bold text-neutral-800 dark:text-neutral-200'>
                {t('New API')}
              </div>
            ) : (
              <div className='w-8 h-8 bg-blue-600 rounded-lg mx-auto'></div>
            )}
          </div>

          {/* Navigation sections */}
          <div className='space-y-2'>
            {hasSectionVisibleModules('chat') &&
              renderSection(t('聊天'), chatMenuItems)}
            {hasSectionVisibleModules('console') &&
              renderSection(t('控制台'), workspaceItems)}
            {hasSectionVisibleModules('personal') &&
              renderSection(t('个人中心'), financeItems)}
            {isAdmin() &&
              hasSectionVisibleModules('admin') &&
              renderSection(t('管理员'), adminItems)}
          </div>
        </div>
      </SidebarBody>
    </Sidebar>
  );
};

export default NewSidebar;
