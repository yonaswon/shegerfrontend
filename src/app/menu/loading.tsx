export default function MenuLoading() {
  return (
    <main className="menuPage menuLoading" aria-busy="true" aria-label="Loading menu">
      <div className="menuTop">
        <div className="wrap menuTopInner">
          <span className="skeleton skeletonMark" />
          <span className="skeleton skeletonWord" />
        </div>
      </div>
      <div className="wrap menuWrap">
        <div className="menuLoadingHead">
          <span className="skeleton skeletonLabel" />
          <span className="skeleton skeletonTitle" />
          <span className="skeleton skeletonText" />
        </div>
        <div className="skeleton skeletonSearch" />
        <div className="skeletonChips">
          {Array.from({ length: 5 }, (_, index) => (
            <span className="skeleton skeletonChip" key={index} />
          ))}
        </div>
        <div className="menuGrid">
          {Array.from({ length: 6 }, (_, index) => (
            <div className="menuCard menuCardSkeleton" key={index}>
              <span className="skeleton skeletonPhoto" />
              <div className="menuCardBody">
                <span className="skeleton skeletonLine" />
                <span className="skeleton skeletonLine short" />
                <span className="skeleton skeletonPrice" />
              </div>
            </div>
          ))}
        </div>
      </div>
    </main>
  );
}
