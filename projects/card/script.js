function timeFormat(monthsOld) {
    if (monthsOld >= 12) {
        let years = Math.floor(monthsOld / 12);
        return years + " " +  "year ago" 
    }
    return monthsOld + " " +  "month ago" 
}

function formatViews(views) {
    if (views >= 1000000) {
        return (views / 1000000).toFixed(1) + "M";
    } else if (views >= 1000) {
        return (views / 1000).toFixed(1) + "K";
    }
    return views;
}

function createCard(title, views, monthsOld, duration, thumbnail, chName) {

    let card = document.createElement("div");
    card.className = "bigO";

    card.innerHTML = `
        <div class="box0">
            <img src="${thumbnail}" alt="Thumbnail">

            <div class="duration">${duration}</div>

            <div class="play-button">▶</div>
        </div>

        <div class="box1">
            <span class="title">${title}</span>

            <div class="child1">
                ${chName} &#10004;
            </div>

            <div class="data">
                <span class="views">${formatViews(views)} views</span>
                <span>•</span>
                <span class="monthsOld">${timeFormat(monthsOld)}</span>
            </div>
        </div>
    `;

    document.querySelector(".container").appendChild(card);
}

// Cards
createCard(
    "JavaScript Exercise 13 - Dynamic Website Builder | Sigma Web Development Course - Tutorial #73",
    114000,
    24,
    "32:13",
    "https://i.ytimg.com/vi/CO_DAXswOrc/hqdefault.jpg?sqp=-oaymwEnCNACELwBSFryq4qpAxkIARUAAIhCGAHYAQHiAQoIGBACGAY4AUAB&rs=AOn4CLAbDeaG5nlgOfmj0aGOejvuL6680Q",
    "CodeWithHarry"
);

createCard(
    "Learn HTML in One Video",
    356000,
    10,
    "18:45",
    "https://i.ytimg.com/vi/CO_DAXswOrc/hqdefault.jpg?sqp=-oaymwEnCNACELwBSFryq4qpAxkIARUAAIhCGAHYAQHiAQoIGBACGAY4AUAB&rs=AOn4CLAbDeaG5nlgOfmj0aGOejvuL6680Q",
    "CodeWithHarry"
);

createCard(
    "CSS Flexbox Complete Guide",
    2100000,
    36,
    "54:20",
    "https://i.ytimg.com/vi/CO_DAXswOrc/hqdefault.jpg?sqp=-oaymwEnCNACELwBSFryq4qpAxkIARUAAIhCGAHYAQHiAQoIGBACGAY4AUAB&rs=AOn4CLAbDeaG5nlgOfmj0aGOejvuL6680Q",
    "CodeWithHarry"
);

createCard(
    "JavaScript DOM Tutorial",
    89000,
    5,
    "41:30",
    "https://i.ytimg.com/vi/CO_DAXswOrc/hqdefault.jpg?sqp=-oaymwEnCNACELwBSFryq4qpAxkIARUAAIhCGAHYAQHiAQoIGBACGAY4AUAB&rs=AOn4CLAbDeaG5nlgOfmj0aGOejvuL6680Q",
    "CodeWithHarry"
);
createCard(
    "JavaScript DOM Tutorial",
    89000,
    5,
    "41:30",
    "https://i.ytimg.com/vi/CO_DAXswOrc/hqdefault.jpg?sqp=-oaymwEnCNACELwBSFryq4qpAxkIARUAAIhCGAHYAQHiAQoIGBACGAY4AUAB&rs=AOn4CLAbDeaG5nlgOfmj0aGOejvuL6680Q",
    "CodeWithHarry"
); createCard(
    "JavaScript DOM Tutorial",
    89000,
    5,
    "41:30",
    "https://i.ytimg.com/vi/CO_DAXswOrc/hqdefault.jpg?sqp=-oaymwEnCNACELwBSFryq4qpAxkIARUAAIhCGAHYAQHiAQoIGBACGAY4AUAB&rs=AOn4CLAbDeaG5nlgOfmj0aGOejvuL6680Q",
    "CodeWithHarry"
); createCard(
    "JavaScript DOM Tutorial",
    89000,
    5,
    "41:30",
    "https://i.ytimg.com/vi/CO_DAXswOrc/hqdefault.jpg?sqp=-oaymwEnCNACELwBSFryq4qpAxkIARUAAIhCGAHYAQHiAQoIGBACGAY4AUAB&rs=AOn4CLAbDeaG5nlgOfmj0aGOejvuL6680Q",
    "CodeWithHarry"
); createCard(
    "JavaScript DOM Tutorial",
    89000,
    5,
    "41:30",
    "https://i.ytimg.com/vi/CO_DAXswOrc/hqdefault.jpg?sqp=-oaymwEnCNACELwBSFryq4qpAxkIARUAAIhCGAHYAQHiAQoIGBACGAY4AUAB&rs=AOn4CLAbDeaG5nlgOfmj0aGOejvuL6680Q",
    "CodeWithHarry"
); createCard(
    "JavaScript DOM Tutorial",
    89000,
    5,
    "41:30",
    "https://i.ytimg.com/vi/CO_DAXswOrc/hqdefault.jpg?sqp=-oaymwEnCNACELwBSFryq4qpAxkIARUAAIhCGAHYAQHiAQoIGBACGAY4AUAB&rs=AOn4CLAbDeaG5nlgOfmj0aGOejvuL6680Q",
    "CodeWithHarry"
); createCard(
    "JavaScript DOM Tutorial",
    89000,
    5,
    "41:30",
    "https://i.ytimg.com/vi/CO_DAXswOrc/hqdefault.jpg?sqp=-oaymwEnCNACELwBSFryq4qpAxkIARUAAIhCGAHYAQHiAQoIGBACGAY4AUAB&rs=AOn4CLAbDeaG5nlgOfmj0aGOejvuL6680Q",
    "CodeWithHarry"
); createCard(
    "JavaScript DOM Tutorial",
    89000,
    5,
    "41:30",
    "https://i.ytimg.com/vi/CO_DAXswOrc/hqdefault.jpg?sqp=-oaymwEnCNACELwBSFryq4qpAxkIARUAAIhCGAHYAQHiAQoIGBACGAY4AUAB&rs=AOn4CLAbDeaG5nlgOfmj0aGOejvuL6680Q",
    "CodeWithHarry"
);