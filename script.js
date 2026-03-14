// 场景数据
const scenesData = {
    'living-room': {
        title: 'Cozy Living Room',
        image: 'cozy-living-room.png.png',
        elements: [
            { id: 'cat', word: 'Cat', phonetic: '/kæt/', chinese: '猫 (māo)', position: { top: '58%', left: '18%', width: '60px', height: '60px' } },
            { id: 'window', word: 'Window', phonetic: '/ˈwɪn.doʊ/', chinese: '窗户 (chuānghu)', position: { top: '20%', left: '45%', width: '120px', height: '80px' } },
            { id: 'chair', word: 'Chair', phonetic: '/tʃer/', chinese: '椅子 (yǐzi)', position: { top: '55%', left: '65%', width: '80px', height: '100px' } },
            { id: 'lamp', word: 'Lamp', phonetic: '/læmp/', chinese: '灯 (dēng)', position: { top: '27%', left: '90%', width: '50px', height: '90px' } }
        ]
    },
    'kitchen': {
        title: 'Bright Kitchen',
        image: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=bright%20kitchen%20with%20fridge%2C%20stove%2C%20sink%2C%20cabinets%2C%20children%20book%20style&image_size=landscape_16_9',
        elements: [
            { id: 'fridge', word: 'Fridge', phonetic: '/frɪdʒ/', chinese: '冰箱 (bīngxiāng)', position: { top: '35%', left: '7%', width: '80px', height: '120px' } },
            { id: 'stove', word: 'Stove', phonetic: '/stoʊv/', chinese: '炉灶 (lúzào)', position: { top: '55%', left: '25%', width: '90px', height: '80px' } },
            { id: 'sink', word: 'Sink', phonetic: '/sɪŋk/', chinese: '水槽 (shuǐcáo)', position: { top: '50%', left: '55%', width: '70px', height: '60px' } },
            { id: 'cabinet', word: 'Cabinet', phonetic: '/ˈkæb.ɪ.nət/', chinese: '橱柜 (chúguì)', position: { top: '25%', left: '75%', width: '100px', height: '60px' } }
        ]
    },
    'bedroom': {
        title: 'Comfortable Bedroom',
        image: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=comfortable%20bedroom%20with%20bed%2C%20nightstand%2C%20lamp%2C%20closet%2C%20children%20book%20style&image_size=landscape_16_9',
        elements: [
            { id: 'bed', word: 'Bed', phonetic: '/bed/', chinese: '床 (chuáng)', position: { top: '55%', left: '45%', width: '150px', height: '100px' } },
            { id: 'nightstand', word: 'Nightstand', phonetic: '/ˈnaɪt.stænd/', chinese: '床头柜 (chuángtóuguì)', position: { top: '75%', left: '15%', width: '60px', height: '70px' } },
            { id: 'lamp', word: 'Lamp', phonetic: '/læmp/', chinese: '台灯 (táidēng)', position: { top: '55%', left: '12%', width: '40px', height: '60px' } },
            { id: 'closet', word: 'Closet', phonetic: '/ˈklɑː.zət/', chinese: '衣柜 (yīguì)', position: { top: '30%', left: '65%', width: '80px', height: '120px' } }
        ]
    },
    'park': {
        title: 'Sunny Park',
        image: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=sunny%20park%20with%20trees%2C%20bench%2C%20flowers%2C%20playground%2C%20children%20book%20style&image_size=landscape_16_9',
        elements: [
            { id: 'tree', word: 'Tree', phonetic: '/triː/', chinese: '树 (shù)', position: { top: '25%', left: '20%', width: '100px', height: '150px' } },
            { id: 'bench', word: 'Bench', phonetic: '/bentʃ/', chinese: '长椅 (chángyǐ)', position: { top: '65%', left: '25%', width: '80px', height: '50px' } },
            { id: 'flower', word: 'Flower', phonetic: '/ˈflaʊ.ər/', chinese: '花 (huā)', position: { top: '85%', left: '85%', width: '80px', height: '80px' } },
            { id: 'playground', word: 'Playground', phonetic: '/ˈpleɪ.ɡraʊnd/', chinese: '操场 (cāochǎng)', position: { top: '55%', left: '75%', width: '120px', height: '100px' } }
        ]
    }
};

// DOM元素
const sceneImage = document.getElementById('scene-image');
const hotspotsContainer = document.getElementById('hotspots-container');
const wordList = document.getElementById('word-list');
const changeSceneButton = document.getElementById('change-scene');
const sceneTitle = document.querySelector('h1');
const sceneDescription = document.querySelector('p.text-primary');

// 当前场景
let currentScene = 'living-room';

// 初始化场景
function initScene(sceneId) {
    const scene = scenesData[sceneId];
    
    // 更新场景标题和描述
    sceneTitle.textContent = scene.title;
    sceneDescription.textContent = `Explore the scene and discover ${scene.elements.length} new words`;
    
    // 更新场景图片
    sceneImage.style.backgroundImage = `url('${scene.image}')`;
    
    // 清空热点
    hotspotsContainer.innerHTML = '';
    
    // 清空单词列表
    wordList.innerHTML = '';
    
    // 添加热点
    scene.elements.forEach(element => {
        const hotspot = document.createElement('div');
        hotspot.className = 'hotspot';
        hotspot.style.top = element.position.top;
        hotspot.style.left = element.position.left;
        hotspot.style.width = element.position.width;
        hotspot.style.height = element.position.height;
        
        // 添加单词气泡
        const wordBubble = document.createElement('div');
        wordBubble.className = 'word-bubble';
        wordBubble.innerHTML = `
            <span class="font-bold text-slate-900">${element.word}</span>
            ${element.phonetic ? `<span class="text-xs text-slate-500 ml-2">/${element.phonetic.replace(/\//g, '')}/</span>` : ''}
            <span class="text-xs text-slate-500 ml-2">${element.chinese}</span>
        `;
        
        hotspot.appendChild(wordBubble);
        hotspotsContainer.appendChild(hotspot);
        
        // 添加点击事件（发音功能）
        hotspot.addEventListener('click', () => {
            speakWord(element.word);
        });
        
        // 添加到单词列表
        const wordItem = document.createElement('div');
        wordItem.className = 'flex items-center justify-between p-3 bg-primary/5 rounded-xl';
        wordItem.innerHTML = `
            <div>
                <p class="font-bold">${element.word} ${element.phonetic ? `<span class="text-xs text-slate-500 ml-1">/${element.phonetic.replace(/\//g, '')}/</span>` : ''}</p>
                <p class="text-xs text-slate-500">${element.chinese}</p>
            </div>
            <button class="flex items-center justify-center size-8 rounded-full bg-primary/10 hover:bg-primary/20 transition-colors" data-word="${element.word}">
                <span class="material-symbols-outlined text-primary">volume_up</span>
            </button>
        `;
        wordList.appendChild(wordItem);
    });
    
    // 添加单词列表中的发音按钮事件
    document.querySelectorAll('#word-list button').forEach(button => {
        button.addEventListener('click', () => {
            const word = button.dataset.word;
            speakWord(word);
        });
    });
    
    // 更新进度条
    updateProgress(scene.elements.length, scene.elements.length);
}

// 发音功能
function speakWord(word) {
    if ('speechSynthesis' in window) {
        const utterance = new SpeechSynthesisUtterance(word);
        speechSynthesis.speak(utterance);
    }
}

// 更新进度条
function updateProgress(current, total) {
    const percentage = Math.round((current / total) * 100);
    const progressBar = document.querySelector('.bg-primary.h-2\.5');
    const progressText = document.querySelector('span.text-xs.font-bold.px-2.py-1.bg-primary\/20.text-primary.rounded-full');
    const progressPercentage = document.querySelector('.flex.justify-between.text-xs.text-slate-500.mt-2 span:nth-child(2)');
    
    if (progressBar) {
        progressBar.style.width = `${percentage}%`;
    }
    
    if (progressText) {
        progressText.textContent = `${current}/${total}`;
    }
    
    if (progressPercentage) {
        progressPercentage.textContent = `${percentage}%`;
    }
}

// 场景切换功能
let sceneKeys = Object.keys(scenesData);
let currentSceneIndex = 0;

changeSceneButton.addEventListener('click', () => {
    currentSceneIndex = (currentSceneIndex + 1) % sceneKeys.length;
    currentScene = sceneKeys[currentSceneIndex];
    initScene(currentScene);
});

// 初始化默认场景
initScene(currentScene);
