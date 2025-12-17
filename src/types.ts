export type Event = {
  id: string;
  title: string;
  description: string;
  date: string;
  time: string;
  location: string;
  price: number;
  image: string;
  category: string;
  availableSeats: number;
};

export type CartItem = Event & {
  quantity: number;
};
