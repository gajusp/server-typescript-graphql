// import { Resolver, Query } from "type-graphql";

// @Resolver()
// export class HelloResolver {
//   @Query(() => String)
//   hello(): string {
//     return "Hello World!";
//   }
// }

// export const resolvers = [HelloResolver] as const;
interface Car {
  id: number;
  carType: string;
  color: string;
  year: number;
}

interface AddCarArgs {
  carType: string;
  color: string;
  year: number;
}

let cars: Car[] = [
  { id: 1, carType: "Sedan", color: "Blue", year: 2022 },
  { id: 2, carType: "Van", color: "Gray", year: 2020 },
  { id: 3, carType: "Convertible", color: "Purple", year: 1974 },
];

const resolvers = {
  Query: {
    getCars: (): Car[] => cars,
  },
  Mutation: {
    addCar: (_: any, args: AddCarArgs): Car => {
      const newCar: Car = {
        id: cars.length + 1,
        carType: args.carType,
        color: args.color,
        year: args.year,
      };
      cars.push(newCar);
      console.log("New car added:", newCar);

      return newCar;
    },
  },
};

export default resolvers;
