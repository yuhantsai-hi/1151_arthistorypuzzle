// ==========================================
// 1. LEVEL CONFIGURATION
// ==========================================

// All information about the six levels lives here.

const levels = [

    {
        name: "《李贊邑等邑義五百餘人造像碑》上段",
        image: "images/level1.jpg",
        rows: 3,
        cols: 3,
        shuffleMoves: 20,

        title: "《李贊邑等邑義五百餘人造像碑》上段",
        description: "現藏於紐約大都會藝術博物館，屬石灰岩造像碑。石碑可分成五層，由上到下是螭首、主次三層造像、題記、底座。螭首由釋迦牟尼的半身像和龍紋圖樣構成。石碑中段的造像圖案是此碑的主題：《維摩詰所說經》第七品《觀眾生品》中「維摩詰與文殊辯論」的故事。辯論的場景中央是菩提雙樹，上方有靈芝、桂樹、吳剛、玉兔等意象。文殊與維摩詰在樹下對坐，《觀眾生品》中舍利弗變化為女子、再恢復原貌的情節，說明性別等身分並非永恆不變的實體，呈現佛教對「空」的哲學的思考。",
        source: "Stele Commissioned by Helian Ziyue (赫蓮子悅) and a Devotional Society of Five Hundred Individuals, The Met Collection. https://www.metmuseum.org/art/collection/search/40406"
    },

    {
        name: "《釋迦牟尼靈鷲山說法圖》全圖",
        image: "images/level2.jpg",
        rows: 3,
        cols: 3,
        shuffleMoves: 30,

        title:"《釋迦牟尼靈鷲山說法圖》全圖",
        description: "《釋迦牟尼靈鷲山說法圖》約製作於唐代八世紀，出土於敦煌莫高窟第十七窟（藏經洞），現收藏於大英博物館。整幅刺繡採直幅構圖，依照畫面內容大致可分為三個部分，由上至下分別為華蓋與飛天、佛陀及其脅侍，以及供養人像與題記。整體以中央佛像為構圖中軸，兩側人物相互呼應，透過人物比例、位置及姿態的差異，呈現佛教圖像中的主從關係。",
        source: "Shakyamuni Preaching on the Vulture Peak, Silk Embroidery on Hemp Cloth, The British Museum. https://www.britishmuseum.org/collection/object/A_MAS-0-1129"
    },

    {
        name: "《百萬塔》",
        image: "images/level3.jpg",
        rows: 3,
        cols: 3,
        shuffleMoves: 40,

        title:"《百萬塔》",
        description: "百萬塔是日本奈良時代（710–794年）的佛教文物，由孝謙天皇（重祚後稱稱德天皇）下令製作。塔為可拆解的木製小塔，塔身以檜木為主，相輪部分則用櫻木等木材。塔內為中空設計，用來收藏陀羅尼經文，目的在祈求神靈護國、延壽消災，並寄望洗滌舊穢、萬象更新。對皇室而言，佛教不僅是國家信仰，更是東亞世界重要的政治資源與先進知識，掌握佛教經典與力量，有助於鞏固統治的正當性。",
        source: "百万塔（ひゃくまんとう）。奈良国立博物館。https://www.narahaku.go.jp/collection/823-0.html"
    },

    {
        name: "《舍利宮》",
        image: "images/level4.jpg",
        rows: 3,
        cols: 3,
        shuffleMoves: 30,

        title: "《舍利宮》",
        description:"舍利宮仿照中國傳統墓葬中的棺槨製作。其前方設有大門，門楣裝飾有蓮花紋、藤蔓紋及錢紋，門口兩側則各有一尊手持兵器的立體護衛。除了具有保存舍利的功能，也呈現出濃厚的宗教與文化象徵。舍利是佛教中極具神聖性的物質，通常指佛陀或高僧遺體火化後留下的遺骨、遺物。佛教徒相信舍利具有特殊的宗教意義，因此會透過建造佛塔、製作供奉容器等方式加以保存與供養。",
        source: "舍利宮。國立歷史博物館。https://collections.culture.tw/nmh_collectionsweb/Collection?GID=MZMQMDMGM7M2"
    },

    {
        name: "《聖德大王神鐘》",
        image: "images/level8.jpg",
        rows: 3,
        cols: 3,
        shuffleMoves: 30,
    
        title: "《聖德大王神鐘》",
        description: "《聖德大王神鐘》是韓國國寶第29號，鑄造於西元771年，現收藏於韓國國立中央博物館。鐘身上刻有《聖德大王神鐘銘》，記錄了當時的歷史背景、鑄造目的及相關人物。鐘銘中提到，當時新羅王朝面臨內憂外患，為了祈求國泰民安、風調雨順，特別鑄造此鐘以供奉於寺廟。鐘的形制與裝飾融合了佛教藝術與新羅文化特色，展現出高度的工藝水平。",
        source: "聖德大王神鐘。慶州國立博物館。https://www.heritage.go.kr/heri/cul/culSelectDetail.do?ccbaCpno=1113700290000&pageNo=1_2_1_0&sngl=Y"
    },

    {
        name: "《百萬塔》局部",
        image: "images/level5.jpg",
        rows: 3,
        cols: 3,
        shuffleMoves: 30,

        title:"《百萬塔》局部",
        description:"孝謙天皇的父親聖武天皇即位後面對不穩的政局，必須藉外力鞏固權力來源，並確保皇位由自己的血脈繼承。他實施嚴格的宗教管控，強化國家佛教與皇室的專屬聯繫。天平感寶元年，聖武天皇退位出家為太上皇，這既是宗教行動，也是政治布局，實則是為了確保身為女性皇太子的孝謙順利繼位。在此脈絡下，百萬塔的建造既是累積功德的虔誠之舉，也是精心的政治操作：實體的小塔與天皇的政治威信結合，使其功績得以具體呈現。",
        source: "百万塔（ひゃくまんとう）。奈良国立博物館。https://www.narahaku.go.jp/collection/823-0.html"
    },

    {
        name: "《李贊邑等邑義五百餘人造像碑》中段",
        image: "images/level6.jpg",
        rows: 3,
        cols: 3,
        shuffleMoves: 30,

        title: "《李贊邑等邑義五百餘人造像碑》中段",
        description:"稱為邑、邑義、都邑等的城鄉社區佛教信仰團體於魏晉南北朝時期流行，由出家僧侶和其他佛教信徒組成，並透過造像（造像上的銘文）將佛教信仰思想傳遞於後世，組織者的構成可以從造像上的題名來了解。刻在石碑正面的提名通常是造像的主要人物，以一個佛龕圖案搭配一個題名的方式組合。《邑義五百餘人造像碑》背面與側面的佛龕與提名共有548個題名，其中地位最顯赫的是鎮東將軍林慮太守赫連子悅，推測此次造碑由他發起。",
        source: "Stele Commissioned by Helian Ziyue (赫蓮子悅) and a Devotional Society of Five Hundred Individuals, The Met Collection. https://www.metmuseum.org/art/collection/search/40406"
    },

    {
        name: "《釋迦牟尼靈鷲山說法圖》局部",
        image: "images/level7.jpg",
        rows: 3,
        cols: 3,
        shuffleMoves: 30,

        title:"《釋迦牟尼靈鷲山說法圖》局部",
        description:"畫面中段由五尊人物構成，是整件作品的主要部分。佛陀兩側分別為觀世音菩薩與大勢至菩薩，兩者皆立於蓮花座上，身體略微轉向中央，頭戴寶冠，身上配有瓔珞、項飾及披帛。相較於佛陀較為簡潔的袈裟，菩薩的服飾具有較多色彩及裝飾變化，身體姿態也較為柔和。在材質與製作技術方面，此作品以麻布作為襯底，並於絲織物上使用不同色彩的絲線進行密集刺繡，透過繡線的排列方向、色彩變化及線條的疏密，表現人物的面部輪廓、衣褶及裝飾細節，使刺繡呈現近似繪畫的視覺效果。",
        source: "Shakyamuni Preaching on the Vulture Peak, Silk Embroidery on Hemp Cloth, The British Museum. https://www.britishmuseum.org/collection/object/A_MAS-0-1129"
    }
]


// ==========================================
// 2. GAME VARIABLES
// ==========================================

let currentLevel = 0;

let tiles = [];

let moveCount = 0;

let picture = new Image();

let imageLoaded = false;


// ==========================================
// 3. HTML ELEMENTS
// ==========================================

const levelScreen = document.getElementById("level-screen");

const gameScreen = document.getElementById("game-screen");

const levelList = document.getElementById("level-list");

const board = document.getElementById("puzzle-board");

const moveDisplay = document.getElementById("move-count");

const levelTitle = document.getElementById("level-title");

const restartButton = document.getElementById("restart-button");

const backButton = document.getElementById("back-button");

const completionModal = document.getElementById("completion-modal");

const finalMoves = document.getElementById("final-moves");

const replayButton = document.getElementById("replay-button");

const modalBackButton = document.getElementById("modal-back-button");

const completedImage = document.getElementById("completed-image");

const imageTitle = document.getElementById("image-title");

const imageText = document.getElementById("image-text");

const imageSource = document.getElementById("image-source");


// ==========================================
// 4. LEVEL SELECTION SCREEN
// ==========================================

function renderLevelSelection() {

    levelList.innerHTML = "";

    levels.forEach((level, index) => {

        const levelNumber = index + 1;

        const card = document.createElement("div");

        card.classList.add("level-card");


        // Level title

        const title = document.createElement("h3");

        title.textContent = level.name;


        // Picture preview

        const preview = document.createElement("img");

        preview.src = level.image;

        preview.alt = `Preview of ${level.name}`;

        preview.classList.add("level-preview");


        // Number of pieces

        const pieces = document.createElement("p");

        pieces.textContent =
            `${level.rows * level.cols} pieces`;


        // Play button

        const button = document.createElement("button");

        button.textContent = "遊玩";

        button.addEventListener("click", () => {

            startLevel(index);

        });


        // Add everything to the card

        card.appendChild(title);

        card.appendChild(preview);

        card.appendChild(pieces);

        card.appendChild(button);

        levelList.appendChild(card);

    });

}


// ==========================================
// 5. START A LEVEL
// ==========================================

function startLevel(levelIndex) {

    currentLevel = levelIndex;

    const level = levels[currentLevel];

    levelTitle.textContent = level.name;

    levelScreen.classList.add("hidden");

    gameScreen.classList.remove("hidden");

    completionModal.classList.add("hidden");

    imageLoaded = false;

    board.innerHTML = "載入圖片中⋯⋯";

    // Load the selected level's picture.

    picture = new Image();

    picture.onload = function () {

        imageLoaded = true;

        // Adapt the board to this particular image.

        board.style.aspectRatio =
            `${picture.naturalWidth} / ${picture.naturalHeight}`;

        // Set the grid dimensions.

        board.style.gridTemplateColumns =
            `repeat(${level.cols}, 1fr)`;

        board.style.gridTemplateRows =
            `repeat(${level.rows}, 1fr)`;

        startGame();

    };

    picture.onerror = function () {

        imageLoaded = false;

        board.textContent =
            "無法載入圖片。請檢查圖片路徑。";

        console.error("圖片載入失敗:", level.image);

    };

    picture.src = level.image;

}


// ==========================================
// 6. START OR RESTART THE PUZZLE
// ==========================================

function startGame() {

    if (!imageLoaded) {
        return;
    }

    const level = levels[currentLevel];

    const totalPieces = level.rows * level.cols;

    // Create the original arrangement.

    tiles = Array.from(
        { length: totalPieces - 1 },
        (_, index) => index
    );

    tiles.push(null);

    moveCount = 0;

    updateMoveCount();

    // Hide completion popup.

    completionModal.classList.add("hidden");

    // Scramble the puzzle.

    shufflePuzzle();

    // Display the puzzle.

    renderBoard();

}


// ==========================================
// 7. SCRAMBLE THE PUZZLE
// ==========================================

function shufflePuzzle() {

    const level = levels[currentLevel];

    const totalPieces = level.rows * level.cols;

    // Reset to the completed arrangement.

    tiles = Array.from(
        { length: totalPieces - 1 },
        (_, index) => index
    );

    tiles.push(null);

    let emptyIndex = tiles.length - 1;

    let previousEmpty = -1;

    // Use the number of scrambling moves
    // assigned to the current level.

    for (let i = 0; i < level.shuffleMoves; i++) {

        let possibleMoves = getNeighbors(emptyIndex);

        // Avoid immediately reversing the previous move.

        possibleMoves = possibleMoves.filter(
            index => index !== previousEmpty
        );

        const randomIndex = Math.floor(
            Math.random() * possibleMoves.length
        );

        const tileIndex = possibleMoves[randomIndex];

        // Swap tile and empty space.

        tiles[emptyIndex] = tiles[tileIndex];

        tiles[tileIndex] = null;

        previousEmpty = emptyIndex;

        emptyIndex = tileIndex;

    }

    // Prevent an already-completed puzzle.

    if (isSolved()) {
        shufflePuzzle();
    }

}


// ==========================================
// 8. FIND NEIGHBORING TILES
// ==========================================

function getNeighbors(emptyIndex) {

    const level = levels[currentLevel];

    const rows = level.rows;

    const cols = level.cols;

    const neighbors = [];

    const row = Math.floor(emptyIndex / cols);

    const col = emptyIndex % cols;


    // Above

    if (row > 0) {
        neighbors.push(emptyIndex - cols);
    }


    // Below

    if (row < rows - 1) {
        neighbors.push(emptyIndex + cols);
    }


    // Left

    if (col > 0) {
        neighbors.push(emptyIndex - 1);
    }


    // Right

    if (col < cols - 1) {
        neighbors.push(emptyIndex + 1);
    }


    return neighbors;

}


// ==========================================
// 9. DISPLAY THE PUZZLE
// ==========================================

function renderBoard() {

    const level = levels[currentLevel];

    const rows = level.rows;

    const cols = level.cols;

    board.innerHTML = "";

    tiles.forEach((tile, index) => {

        const piece = document.createElement("div");

        if (tile === null) {

            piece.classList.add("empty-tile");

        } else {

            piece.classList.add("puzzle-tile");

            piece.style.backgroundImage =
                `url("${level.image}")`;


            // Find the tile's original position.

            const originalRow = Math.floor(tile / cols);

            const originalCol = tile % cols;


            // Calculate background position.

            const xPosition =
                (originalCol / (cols - 1)) * 100;

            const yPosition =
                (originalRow / (rows - 1)) * 100;


            piece.style.backgroundSize =
                `${cols * 100}% ${rows * 100}%`;

            piece.style.backgroundPosition =
                `${xPosition}% ${yPosition}%`;


            // Clicking a tile attempts to move it.

            piece.addEventListener("click", () => {

                moveTile(index);

            });

        }

        board.appendChild(piece);

    });

}


// ==========================================
// 10. MOVE A TILE
// ==========================================

function moveTile(clickedIndex) {

    if (isSolved()) {
        return;
    }

    const emptyIndex = tiles.indexOf(null);

    const validMoves = getNeighbors(emptyIndex);

    // Only allow adjacent tiles to move.

    if (!validMoves.includes(clickedIndex)) {
        return;
    }

    // Swap tile and empty space.

    tiles[emptyIndex] = tiles[clickedIndex];

    tiles[clickedIndex] = null;

    moveCount++;

    updateMoveCount();

    renderBoard();

    // Check completion.

    checkCompletion();

}


// ==========================================
// 11. CHECK IF THE PUZZLE IS SOLVED
// ==========================================

function isSolved() {

    return tiles.every((tile, index) => {

        if (index === tiles.length - 1) {
            return tile === null;
        }

        return tile === index;

    });

}


// ==========================================
// 12. COMPLETION
// ==========================================

function checkCompletion() {

    if (!isSolved()) {
        return;
    }

    // Get information about the current level.

    const level = levels[currentLevel];

    // Display move count.

    finalMoves.textContent = moveCount;

    // Display the completed picture.

    completedImage.src = level.image;

    // Display image information.

    imageTitle.textContent = level.title;

    imageText.textContent = level.description;

    imageSource.textContent = level.source;

    // Show completion popup.

    completionModal.classList.remove("hidden");

}


// ==========================================
// 13. MOVE COUNTER
// ==========================================

function updateMoveCount() {

    moveDisplay.textContent = moveCount;

}


// ==========================================
// 14. NAVIGATION BUTTONS
// ==========================================


// Restart current puzzle.

restartButton.addEventListener("click", () => {

    if (imageLoaded) {
        startGame();
    }

});


// Return to level selection.

function returnToLevels() {

    completionModal.classList.add("hidden");

    gameScreen.classList.add("hidden");

    levelScreen.classList.remove("hidden");

    renderLevelSelection();

}


backButton.addEventListener("click", returnToLevels);

modalBackButton.addEventListener("click", returnToLevels);


// Replay current level.

replayButton.addEventListener("click", () => {

    startGame();

});


// ==========================================
// 15. INITIALIZE THE GAME
// ==========================================

// Display level selection when the page opens.

renderLevelSelection();
