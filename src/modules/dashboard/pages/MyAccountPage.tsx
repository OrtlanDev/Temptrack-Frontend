function MyAccountPage() {
    return (
        <div className="flex items-end h-screen w-screen">
            <div className="grid grid-cols-3 grid-rows-2 gap-4 w-full mb-4 h-[calc(100%-2rem)]">
                <div className="col-start-1 col-end-3"></div>

                <div className="grid grid-cols-2 grid-rows-2 gap-4">
                    <div className="container glass c-shadow-md col-start-1 col-end-3"></div>
                    <div className="container glass c-shadow-md"></div>
                    <div className="container glass c-shadow-md"></div>
                </div>
                <div className="container glass c-shadow-md"></div>
            </div>
        </div>
    );
}

export default MyAccountPage;
