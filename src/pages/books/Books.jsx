import { useContext } from "react";
import { BookContext } from "../../context/BookContext";
import { Tab, Tabs, TabList, TabPanel } from 'react-tabs';
import 'react-tabs/style/react-tabs.css';
import ReadList from "../../listedbooks/ReadList";
import WishList from "../../listedbooks/WishList";

const Books = () => {
    const {readList, wishList} = useContext(BookContext);
    return (
      <div className="mt-33 lg:mt-15 space-y-10">
        <div className="bg-[#f3f3f3] p-10 rounded-2xl">
          <h1 className="text-2xl font-black text-center">BOOKS</h1>
        </div>
        <div>
          <Tabs>
            <TabList>
              <Tab>Readlist</Tab>
              <Tab>Wishlist</Tab>
            </TabList>

            <TabPanel>
              <ReadList></ReadList>
            </TabPanel>
            <TabPanel>
              <WishList></WishList>
            </TabPanel>
          </Tabs>
        </div>
      </div>
    );
};

export default Books;