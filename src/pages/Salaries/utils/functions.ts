import { type Salary } from "@/types/api";

export const getCurrentSalary = (salaries: Salary[]) => {
  return salaries.toSorted(
    (firstSalary, secondSalary) =>
      new Date(secondSalary.paidAt).getTime() -
      new Date(firstSalary.paidAt).getTime(),
  )[0];
};
