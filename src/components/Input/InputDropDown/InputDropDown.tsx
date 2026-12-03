import { ReactNode, useMemo, useState } from 'react';
import InputWrapper from '../InputWrapper/InputWrapper';
import styles from './InputDropDown.module.scss';
import { faChevronDown, faChevronUp, IconDefinition } from '@fortawesome/free-solid-svg-icons';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { useDropDown } from '@/hooks/useDropDown';
import DropDownList from '../DropDownList/DropDownList';
import { IDropDownOption } from '@/interfaces/IRecords';

interface IInputDropDown<T> {
  label?: string | ReactNode;
  icon?: IconDefinition;
  isActive?: boolean;
  placeholder: string;
  permanentPlaceholder?: boolean;
  value: number | string | null | undefined;
  setValue: (value: IDropDownOption<T> | null) => void;
  options: IDropDownOption<T>[];
  isDisabled: boolean;
  isSmall?: boolean;
  isMedium?: boolean;
  isInverse?: boolean;
  isInverseLight?: boolean;
  allowRemoval?: boolean;
  listClasses?: string[];
  usePortal?: boolean;
}

const InputDropDown = <T,>({label, icon, isActive, placeholder, permanentPlaceholder, value, setValue, options, isDisabled, isSmall, isMedium, isInverse, isInverseLight, allowRemoval, listClasses, usePortal = true}: IInputDropDown<T>) => {
  const {isOpen, triggerRef, wrapperRef, listRef, activeIndex, setActiveIndex, handleTriggerClick, handleKeyDown} = useDropDown({options, value, setValue, preventClickClose: !usePortal});

  const [isInverseDisplay, setIsInverseDisplay] = useState<boolean>(false);

  const displayLabel = useMemo(() => {  
    const selectedOption = options.find(option => option.value === value);
    
    return permanentPlaceholder ? placeholder : selectedOption?.label ?? placeholder; 
  }, [value, options, placeholder, permanentPlaceholder]);

  return (
    <InputWrapper
      label={label}
      wrapperClass={[icon ? '' : 'faux-input']}
      fieldWrapperClass={[isSmall ? 'small' : "", isMedium ? "medium" : "", icon ? 'has-icon' : ""]}
    >
      <div className={`${styles.dropdown}${isSmall ? ` ${styles.small}` : ""}
      ${isMedium ? ` ${styles.medium}` : ""}${isInverse ? ` ${styles.inverse}` : ""}
      ${isInverseLight ? ` ${styles['inverse-light']}` : ""}
      
      `} ref={wrapperRef}>
        <button
          ref={triggerRef}
          type="button"
          className={`${(isOpen || (isActive && !usePortal)) ? styles.open : ""}${isInverseDisplay ? ` ${styles['display-up']}` : ""}${icon ? ` ${styles['icon-button']}` : ""}${isActive ? ` ${styles.active}` : ""}`}
          aria-haspopup="listbox"
          aria-expanded={isOpen || (isActive && !usePortal)}
          aria-activedescendant={(isOpen || (isActive && !usePortal)) && activeIndex >= 0 ? `listboxOption_${options[activeIndex]?.value}` : undefined}
          disabled={options.length === 0 || isDisabled}
          onClick={(e) => handleTriggerClick(e)}
          onKeyDown={(e) => handleKeyDown(e)}
        >
          {icon && (
            <FontAwesomeIcon icon={icon} className={styles['field-icon']} />
          )}
          {displayLabel}
          <FontAwesomeIcon icon={
            usePortal 
              ? faChevronDown
              : (isOpen || (isActive && !usePortal))
                ? faChevronUp
                : faChevronDown
            } className={icon ? styles['icon-chevron'] : ""} />
        </button>
        <DropDownList
          isSmall={isSmall}
          isInverse={isInverse}
          isInverseLight={isInverseLight}
          isMedium={isMedium}
          classes={[...!usePortal ? ['standard-list'] : [], ...listClasses ? listClasses : []]}
          isOpen={isOpen || (!!isActive && !usePortal)}
          activeIndex={activeIndex}
          setActiveIndex={setActiveIndex}
          value={value}
          options={options}
          handleTriggerClick={handleTriggerClick}
          setValue={setValue}
          triggerRef={triggerRef}
          allowRemoval={allowRemoval}
          placeholder={placeholder}
          onPositionChange={(inverse: boolean) => setIsInverseDisplay(inverse)}
          listRef={listRef}
          usePortal={usePortal}
        />
      </div>
    </InputWrapper>
  )
};

export default InputDropDown;