import { toast } from "react-toastify";

const STORAGE_KEY = 'appList';

// get
export const loadAppList = () => {
    try {
        const data = localStorage.getItem(STORAGE_KEY);
        return data ? JSON.parse(data) : [];
    } catch (err) {
        console.log(err);
        return [];
    }
};

// save
export const updateList = (appData) => {
    const appList = loadAppList();

    try {
        const isDuplicate = appList.some((a) => a.id === appData.id);
        if (isDuplicate) return alert('Already added in installed app list');

        const updatedAppList = [...appList, appData];
        localStorage.setItem(STORAGE_KEY, JSON.stringify(updatedAppList));
        toast.success("App Installed!");
    } catch (err) {
        console.log(err);
    }
};

// delete
export const removeFromAppList = (id) => {
    const appList = loadAppList();
    try {
        const updatedAppList = appList.filter((a) => a.id !== id);
        localStorage.setItem(STORAGE_KEY, JSON.stringify(updatedAppList));
        toast.success("App Removed!");
    } catch (err) {
        console.log(err);
    }
};


