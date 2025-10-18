import { useEffect } from 'react';

const useDisableDefaultSelectOption = () => {
  let initialSelectElements; 
  useEffect(() => {
    const disableDefaultOption = (selectElements) => {
      selectElements.forEach((selectElement) => {
        if (selectElement.options[0]?.value === "-1") {
          selectElement.options[0].disabled = true;
        }
      });
    };

    initialSelectElements = document.querySelectorAll("select");
    disableDefaultOption(initialSelectElements);

    const observer = new MutationObserver((mutationsList) => {
      mutationsList.forEach(mutation => {
        if (mutation.type === 'childList') {
          const newSelectElements = Array.from(mutation.addedNodes).filter(node => node.tagName === 'SELECT');
          if (newSelectElements.length > 0) {
            disableDefaultOption(newSelectElements);
          }
        }
      });
    });

    observer.observe(document.body, {
      childList: true,
      subtree: true,
    });

    return () => {
      observer.disconnect();
    };
  }, [initialSelectElements]);
};

export default useDisableDefaultSelectOption;
