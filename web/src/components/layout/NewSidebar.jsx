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
import { Link, useLocation } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { getLucideIcon } from '../../helpers/render';
import { ChevronLeft } from 'lucide-react';
import { useSidebar } from '../../hooks/common/useSidebar';
import { useMinimumLoadingTime } from '../../hooks/common/useMinimumLoadingTime';
import { isAdmin, isRoot, showError } from '../../helpers';
import { cn } from '@/lib/utils';
import { motion, AnimatePresence } from 'framer-motion';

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

const SidebarLink = ({ item, isSelected, isCollapsed, onClick }) => {
  const textColor = isSelected
    ? 'text-blue-600 dark:text-blue-400'
    : 'text-gray-700 dark:text-gray-300';
  const bgColor = isSelected
    ? 'bg-blue-50 dark:bg-blue-900/20'
    : 'hover:bg-gray-100 dark:hover:bg-gray-800/50';

  return (
    <Link
      to={item.to}
      onClick={onClick}
      className={cn(
        'flex items-center gap-3 px-3 py-2.5 rounded-lg transition-all duration-200 group relative',
        bgColor,
        textColor,
        'hover:shadow-sm'
      )}
    >
      <div className='flex-shrink-0 w-5 h-5 flex items-center justify-center'>
        {getLucideIcon(item.itemKey, isSelected)}
      </div>
      <AnimatePresence mode='wait'>
        {!isCollapsed && (
          <motion.span
            initial={{ opacity: 0, width: 0 }}
            animate={{ opacity: 1, width: 'auto' }}
            exit={{ opacity: 0, width: 0 }}
            transition={{ duration: 0.2 }}
            className='text-sm font-medium whitespace-nowrap overflow-hidden'
          >
            {item.text}
          </motion.span>
        )}
      </AnimatePresence>
      {isSelected && (
        <motion.div
          layoutId='sidebar-indicator'
          className='absolute left-0 w-1 h-8 bg-blue-600 dark:bg-blue-400 rounded-r-full'
          transition={{ type: 'spring', stiffness: 300, damping: 30 }}
        />
      )}
    </Link>
  );
};

const SidebarSection = ({ title, items, isCollapsed, selectedKey, onNavigate }) => {
  if (items.length === 0) return null;

  return (
    <div className='mb-6'>
      {!isCollapsed && title && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className='px-3 mb-2 text-xs font-semibold text-gray-500 dark:text-gray-400 uppercase tracking-wider'
        >
          {title}
        </motion.div>
      )}
      <div className='space-y-1'>
        {items.map((item) => (
          <SidebarLink
            key={item.itemKey}
            item={item}
            isSelected={selectedKey === item.itemKey}
            isCollapsed={isCollapsed}
            onClick={onNavigate}
          />
        ))}
      </div>
    </div>
  );
};

const NewSidebar = ({ onNavigate = () => {}, collapsed = false, onToggleCollapsed = () => {} }) => {
  const { t } = useTranslation();
  const {
    isModuleVisible,
    hasSectionVisibleModules,
    loading: sidebarLoading,
  } = useSidebar();

  const showSkeleton = useMinimumLoadingTime(sidebarLoading, 200);
  const [selectedKey, setSelectedKey] = useState('home');
  const [chatItems, setChatItems] = useState([]);
  const location = useLocation();
  const [routerMapState, setRouterMapState] = useState(routerMap);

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

  useEffect(() => {
    if (collapsed) {
      document.body.classList.add('sidebar-collapsed');
      document.documentElement.style.setProperty('--sidebar-current-width', '64px');
    } else {
      document.body.classList.remove('sidebar-collapsed');
      document.documentElement.style.setProperty('--sidebar-current-width', '260px');
    }
  }, [collapsed]);

  if (showSkeleton) {
    return (
      <div className='h-full w-full bg-white dark:bg-gray-900 p-4 space-y-4 animate-pulse'>
        {Array.from({ length: 6 }).map((_, idx) => (
          <div
            key={idx}
            className='h-10 rounded-2xl bg-gray-200 dark:bg-gray-800'
          ></div>
        ))}
      </div>
    );
  }

  return (
    <motion.div
      initial={false}
      animate={{
        width: collapsed ? '64px' : '260px',
      }}
      transition={{ duration: 0.3, ease: [0.4, 0, 0.2, 1] }}
      className={cn(
        'h-full flex flex-col bg-white dark:bg-gray-900 border-r border-gray-200 dark:border-gray-800',
        'relative overflow-hidden'
      )}
    >
      {/* 主要内容区域 */}
      <div className='flex-1 overflow-y-auto overflow-x-hidden py-4 px-2 scrollbar-thin scrollbar-thumb-gray-300 dark:scrollbar-thumb-gray-700'>
        {/* 聊天区域 */}
        {hasSectionVisibleModules('chat') && (
          <SidebarSection
            title={t('聊天')}
            items={chatMenuItems}
            isCollapsed={collapsed}
            selectedKey={selectedKey}
            onNavigate={onNavigate}
          />
        )}

        {/* 控制台区域 */}
        {hasSectionVisibleModules('console') && (
          <SidebarSection
            title={t('控制台')}
            items={workspaceItems}
            isCollapsed={collapsed}
            selectedKey={selectedKey}
            onNavigate={onNavigate}
          />
        )}

        {/* 个人中心区域 */}
        {hasSectionVisibleModules('personal') && (
          <SidebarSection
            title={t('个人中心')}
            items={financeItems}
            isCollapsed={collapsed}
            selectedKey={selectedKey}
            onNavigate={onNavigate}
          />
        )}

        {/* 管理员区域 */}
        {isAdmin() && hasSectionVisibleModules('admin') && (
          <SidebarSection
            title={t('管理员')}
            items={adminItems}
            isCollapsed={collapsed}
            selectedKey={selectedKey}
            onNavigate={onNavigate}
          />
        )}
      </div>

      {/* 底部折叠按钮 */}
      <div className='p-2 border-t border-gray-200 dark:border-gray-800'>
        <button
          onClick={onToggleCollapsed}
          className={cn(
            'w-full flex items-center justify-center gap-2 px-3 py-2.5 rounded-lg',
            'bg-gray-50 dark:bg-gray-800/50 hover:bg-gray-100 dark:hover:bg-gray-800',
            'text-gray-700 dark:text-gray-300 transition-all duration-200',
            'group'
          )}
        >
          <motion.div
            animate={{ rotate: collapsed ? 180 : 0 }}
            transition={{ duration: 0.3 }}
            className='flex-shrink-0'
          >
            <ChevronLeft size={18} strokeWidth={2.5} />
          </motion.div>
          <AnimatePresence mode='wait'>
            {!collapsed && (
              <motion.span
                initial={{ opacity: 0, width: 0 }}
                animate={{ opacity: 1, width: 'auto' }}
                exit={{ opacity: 0, width: 0 }}
                transition={{ duration: 0.2 }}
                className='text-sm font-medium whitespace-nowrap overflow-hidden'
              >
                {t('收起侧边栏')}
              </motion.span>
            )}
          </AnimatePresence>
        </button>
      </div>
    </motion.div>
  );
};

export default NewSidebar;
