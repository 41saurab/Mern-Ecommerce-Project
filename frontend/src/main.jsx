import { createRoot } from "react-dom/client";
import "./index.css";
import RouterConfigComponent from "./config/routerConfig";
import { Provider } from "react-redux";
import storeConfig from "./config/storeConfig";

createRoot(document.getElementById("root")).render(
    <Provider store={storeConfig}>
        <RouterConfigComponent />
    </Provider>
);
