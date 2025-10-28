"use client";

import SelectBtn from "@/assets/baseSelect/select_Btn.png";
import selectMain from "@/assets/baseSelect/select_Main.png";
import Select_Mini from "@/assets/baseSelect/select_Mini.svg";
import JTImage from "../JTImage";
import { motion, AnimatePresence } from "framer-motion";
import { useState } from "react";

interface SelectOption {
  value: number;
  name: string;
  id: number;
}

type BaseSelectProps = {
  options: SelectOption[];
  onChange: (value: number) => void;
  value: number;
};

const BaseSelect = ({ options, onChange, value }: BaseSelectProps) => {
  const [isSelect, setIsSelect] = useState(false);
  const [selectValue, setSelectValue] = useState(value);

  const dropdownVariants = {
    open: {
      opacity: 1,
      y: 0,
      transition: {
        type: "spring",
        stiffness: 300,
        damping: 24,
        staggerChildren: 0.05,
      },
    },
    closed: {
      opacity: 0,
      y: -10,
      transition: {
        duration: 0.2,
      },
    },
  };

  const optionVariants = {
    open: { opacity: 1, y: 0 },
    closed: { opacity: 0, y: -5 },
  };

  return (
    <div className="flex items-center justify-center">
      <div className="relative z-20">
        <JTImage
          src={selectMain}
          alt="select"
          className="w-[3.3125rem] h-[1.875rem] cursor-pointer"
          onClick={() => setIsSelect(!isSelect)}
        >
          <div className=" flex items-center justify-center w-full h-full text-xs">
            {options.find((option) => option.value === selectValue)?.name}
          </div>
        </JTImage>

        <AnimatePresence>
          {isSelect && (
            <motion.div
              className="absolute top-full left-0 mt-1 w-full "
              variants={dropdownVariants}
              initial="closed"
              animate="open"
              exit="closed"
             
            >
              {options.map((option) => {
               
                return (
                  <motion.div className=" relative z-50 " key={option.id} variants={optionVariants} onClick={(e) => {
                    e.stopPropagation();
                    setIsSelect(false);
                    onChange(option.value);
                    setSelectValue(option.value);
                  }}>
                    <JTImage
                      src={selectMain}
                      alt="select"
                      className="w-[3.3125rem] h-[1.875rem] cursor-pointer"
                      
                    >
                      <div className=" flex items-center justify-center w-full h-full text-xs">
                        {option.name}
                      </div>
                    </JTImage>
                  </motion.div>
                );
              })}
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      <JTImage
        src={SelectBtn}
        alt="select"
        className="w-[2.125rem] h-[1.875rem] cursor-pointer"
        onClick={() => setIsSelect(!isSelect)}
      >
        <div className="flex items-center justify-center w-full h-full">
          <Select_Mini
            className={` ${
              isSelect ? "-rotate-90" : "rotate-90"
            } duration-200 w-3 h-3 transform-gpu mb-1 fill-[#C3C3C3]`}
          />
        </div>
      </JTImage>
    </div>
  );
};
export default BaseSelect;
