import BasicAgeCalculator from "@/components/BasicAgeCalculator";
import { Card, CardContent, CardHeader } from "@/components/shadcnui/card";
import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Basic | Age Calculator",
  description: "It helps to calculate your age",
};

const page = () => {
  return (
    <section className="grid h-dvh place-items-center">
      <Card className="min-w-sm">
        <CardHeader className="text-center text-2xl">
          Basic Age Calculator
        </CardHeader>
        <CardContent>
          <BasicAgeCalculator />
        </CardContent>
      </Card>
    </section>
  );
};

export default page;
