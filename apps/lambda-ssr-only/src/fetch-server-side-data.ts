import { Props } from "./App";

// this function mocks the fetching of server-side data
export const fetchServerSideData = async (): Promise<Props> => {
    // Simulate an async data fetch with a delay
    return new Promise((resolve) => {
        setTimeout(() => {
            resolve({ posts: [
                { id: 1, title: "First Post", content: "This is the content of the first post." },
                { id: 2, title: "Second Post", content: "This is the content of the second post." },
                { id: 3, title: "Third Post", content: "This is the content of the third post." },
                { id: 4, title: "Fourth Post", content: "This is the content of the fourth post." },
            ] });
        }, 100); // 100ms delay
    });
};
