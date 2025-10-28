const BoxMoreLayout = ({ children }: { children: React.ReactNode }) => {
    return(
        <div className="w-full flex flex-col relative h-full">
            {children}
        </div>
    )
};
export default BoxMoreLayout;
