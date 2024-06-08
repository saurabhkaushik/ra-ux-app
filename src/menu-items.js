const menuItems = {
  items: [
    {
      id: 'navigation',
      title: 'Navigation',
      type: 'group',
      icon: 'icon-navigation',
      children: [
        {
          id: 'dashboard',
          title: 'Dashboard',
          type: 'item',
          icon: 'feather icon-home',
          url: '/app/dashboard/default'
        }
      ]
    },
    {
      id: 'ui-forms',
      title: 'RECRUITMENT SERVICES',
      type: 'group',
      icon: 'icon-group',
      children: [
        {
          id: 'forms',
          title: 'Candidate Screening',
          type: 'item',
          icon: 'feather icon-file-text',
          url: '/services/screening'
        },

        {
          id: 'table',
          title: 'Candidate Pitching',
          type: 'item',
          icon: 'feather icon-server',
          url: '/services/pitching'
        },
        {
          id: 'table',
          title: 'Candidate Assessment',
          type: 'item',
          icon: 'feather icon-server',
          url: '/services/evaluation'
        }
      ]
    }
  ]
};

export default menuItems;
