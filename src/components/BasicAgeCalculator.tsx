"use client";

import { useState } from "react";
import { Button } from "./shadcnui/button";
import { Calendar } from "./shadcnui/calendar";
import { Popover, PopoverContent, PopoverTrigger } from "./shadcnui/popover";

const BasicAgeCalculator = () => {
  const [open, setOpen] = useState(false);

  return (
    <div className="grid gap-6">
      <div className="text-center">Select your date of birth</div>
      <div className="">
        <Popover
          open={open}
          onOpenChange={setOpen}>
          <PopoverTrigger
            render={
              <Button
                variant="outline"
                id="date"
                className="w-full justify-start text-center font-normal">
                Select Date
                {/* {date ? date.toLocaleDateString() : "Select date"} */}
              </Button>
            }></PopoverTrigger>
          <PopoverContent
            className="w-full overflow-hidden p-0"
            align="center">
            <Calendar
              mode="single"
              //   selected={date}
              //   defaultMonth={date}
              captionLayout="dropdown"
              //   onSelect={(date) => {
              //     setDate(date);
              //     setOpen(false);
              //   }}
            />
          </PopoverContent>
        </Popover>
      </div>
    </div>
  );
};

export default BasicAgeCalculator;
