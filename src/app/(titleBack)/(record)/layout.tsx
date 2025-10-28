const RecordLayout = ({ children }: { children: React.ReactNode }) => {
    return <div className="flex flex-col relative h-[calc(var(--vh,1vh)*100-3.875rem)]">
        {children}
    </div>
};
export default RecordLayout;
