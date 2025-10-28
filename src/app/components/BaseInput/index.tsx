"use client";
import type { InputHTMLAttributes } from "react";
import { useEffect, useRef } from "react";

interface BaseInputProps extends InputHTMLAttributes<HTMLInputElement> {
  containerClassName?: string;
  bgImage: string;
  error?: string;
  topClassName?: string;
}

const BaseInput = ({
  containerClassName,
  bgImage,
  className,
  error,
  topClassName,
  ...props
}: BaseInputProps) => {
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    const handleFocus = () => {
      // 延迟滚动以确保虚拟键盘完全显示
      setTimeout(() => {
        if (inputRef.current) {
          inputRef.current.scrollIntoView({
            behavior: 'smooth',
            block: 'center',
            inline: 'nearest'
          });
        }
      }, 300);
    };

    const inputElement = inputRef.current;
    if (inputElement) {
      inputElement.addEventListener('focus', handleFocus);
      return () => {
        inputElement.removeEventListener('focus', handleFocus);
      };
    }
  }, []);

  return (
    <div className={`flex flex-col ${topClassName ?? ""}`}>
      <div
        className={`relative flex items-center px-4 ${containerClassName ?? ""}`}
        style={{
          backgroundImage: `url(${bgImage})`,
          backgroundSize: "100% 100%",
          backgroundRepeat: "no-repeat",
          backgroundPosition: "center",
          // 移动端适配：确保在虚拟键盘弹出时背景不会变形
          minHeight: "inherit",
        }}
      >
        <input
          ref={inputRef}
          className={`h-full w-full bg-transparent font-bold text-white outline-none [text-shadow:0_1px_2px_rgba(0,0,0,0.4)] placeholder:text-white/70 ${
            className ?? ""
          }`}
          // 移动端优化属性
          autoComplete="off"
          autoCorrect="off"
          autoCapitalize="off"
          spellCheck="false"
          // 防止iOS Safari缩放
          style={{
            fontSize: '1rem',
            WebkitAppearance: 'none',
            WebkitUserSelect: 'text',
            // 确保在iOS设备上输入框高度不会因键盘弹出而改变
            WebkitTransform: 'translateZ(0)',
          }}
          {...props}
        />
      </div>
      {error && (
        <p className="text-red-500 text-xs mt-1 text-left pl-2 w-full ">
          {error}
        </p>
      )}
    </div>
  );
};

export default BaseInput;
