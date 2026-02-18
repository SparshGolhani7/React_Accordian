const accordionData = () => {
  return [
    {
      id: 1,
      title: 'What is React?',
      content:
        'React is a JavaScript library used for building fast and interactive user interfaces for web and mobile applications.',
    },
    {
      id: 2,
      title: 'How does the virtual DOM work?',
      content:
        "The virtual DOM is a lightweight JavaScript representation of the real DOM. React uses it to optimize UI rendering by updating only what's necessary.",
    },
    {
      id: 3,
      title: 'What are props in React?',
      content:
        'Props (short for properties) are used to pass data from parent to child components in React.',
    },
    {
      id: 4,
      title: 'What is a state in React?',
      content:
        'State is a built-in object in React that stores dynamic data and controls component behavior.',
    },
    {
      id: 5,
      title: 'What is the useState hook?',
      content:
        'The useState hook lets you add local state to functional components in React.',
    },
    {
      id: 6,
      title: 'What is useEffect used for?',
      content:
        'The useEffect hook lets you perform side effects such as data fetching, subscriptions, and manual DOM manipulation.',
    },
    {
      id: 7,
      title: 'What are keys in React lists?',
      content:
        'Keys help React identify which items have changed, are added, or removed. They should be unique and stable.',
    },
    {
      id: 8,
      title:
        'What is the difference between controlled and uncontrolled components?',
      content:
        'Controlled components rely on React state to manage inputs, while uncontrolled components use the DOM directly via refs.',
    },
    {
      id: 9,
      title: 'How does lifting state up work?',
      content:
        'Lifting state up means moving shared state to the closest common ancestor so multiple components can access it.',
    },
    {
      id: 10,
      title: 'What is React Router?',
      content:
        'React Router is a library used to handle routing in React applications, enabling navigation without full page reloads.',
    },
  ];
};

export default accordionData;
