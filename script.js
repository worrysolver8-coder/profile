// DOM読み込み完了後に実行
document.addEventListener('DOMContentLoaded', function() {
    // スムーススクロール
    const links = document.querySelectorAll('a[href^="#"]');
    links.forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            if (target) {
                target.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });
            }
        });
    });

    // スクロールアニメーション
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };

    const observer = new IntersectionObserver(function(entries) {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
            }
        });
    }, observerOptions);

    // アニメーション対象要素を監視
    const animateElements = document.querySelectorAll('.personality-card, .achievement-card, .hobby-item');
    animateElements.forEach(el => {
        el.style.opacity = '0';
        el.style.transform = 'translateY(30px)';
        el.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
        observer.observe(el);
    });

    // 趣味アイテムのクリックイベント
    const hobbyItems = document.querySelectorAll('.hobby-item');
    hobbyItems.forEach(item => {
        item.addEventListener('click', function() {
            const hobbyName = this.querySelector('span').textContent;
            showHobbyMessage(hobbyName);
        });
    });

    // プロフィール画像のクリックイベント
    const profilePic = document.querySelector('.profile-pic');
    if (profilePic) {
        profilePic.addEventListener('click', function() {
            this.style.transform = 'scale(1.1) rotate(360deg)';
            setTimeout(() => {
                this.style.transform = 'scale(1) rotate(0deg)';
            }, 600);
            
            showRandomMessage();
        });
    }

    // 統計カードのホバーエフェクト
    const statItems = document.querySelectorAll('.stat-item');
    statItems.forEach(item => {
        item.addEventListener('mouseenter', function() {
            this.style.transform = 'translateY(-10px) scale(1.05)';
        });
        
        item.addEventListener('mouseleave', function() {
            this.style.transform = 'translateY(-5px) scale(1)';
        });
    });

    // パーソナリティカードのクリックエフェクト
    const personalityCards = document.querySelectorAll('.personality-card');
    personalityCards.forEach(card => {
        card.addEventListener('click', function() {
            const title = this.querySelector('h3').textContent;
            showPersonalityMessage(title);
        });
    });
});

// メッセージ表示関数
function showMessage() {
    const messages = [
        "一緒に楽しくダイエットしましょう！😊",
        "無理しない健康習慣を作りましょう！",
        "ズボラでも続けられる方法をお教えします！",
        "朝活で一日を気持ちよくスタートしませんか？",
        "みんなで支え合いながら健康になりましょう！"
    ];
    
    const randomMessage = messages[Math.floor(Math.random() * messages.length)];
    showAlert(randomMessage, 'success');
}

function showBook() {
    showAlert("「ゆる楽FARダイエット」で無理なく健康に！📚✨", 'info');
}

function showHobbyMessage(hobby) {
    const hobbyMessages = {
        'バスケットボール': '身長185cmを活かしてバスケを楽しんでいます！🏀',
        'ゲーム': 'ゲームでリフレッシュ！楽しみながらストレス解消です🎮',
        'web3': '新しい技術にも興味津々！常に学び続けています💻',
        '朝活（AM5:30〜）': '早起きは三文の徳！朝の時間を有効活用しています🌅',
        '作業療法士': '人の健康をサポートする専門知識を活かしています🏥',
        '愛嬌・つながり': '人とのつながりを大切に、笑顔で過ごしています😊'
    };
    
    const message = hobbyMessages[hobby] || `${hobby}について熱く語れます！`;
    showAlert(message, 'info');
}

function showPersonalityMessage(personality) {
    const personalityMessages = {
        '継続力×即行動': '思い立ったらすぐ行動！継続は力なりです💪',
        'ズボラとサボリの天才': 'だからこそ、無理なく続けられる方法を知っています😄',
        '共感・感情・快適': 'みんなの気持ちに寄り添います❤️',
        '予知・習慣術・知識': 'データと経験に基づいたアプローチです📊'
    };
    
    const message = personalityMessages[personality] || 'これが私の特徴です！';
    showAlert(message, 'success');
}

function showRandomMessage() {
    const messages = [
        "こんにちは！なおオジさんです😊",
        "今日も元気にいきましょう！",
        "健康第一、楽しく続けることが大切です！",
        "一緒にがんばりましょう！",
        "笑顔が一番の健康法です😄"
    ];
    
    const randomMessage = messages[Math.floor(Math.random() * messages.length)];
    showAlert(randomMessage, 'success');
}

// アラート表示関数
function showAlert(message, type = 'info') {
    // 既存のアラートを削除
    const existingAlert = document.querySelector('.custom-alert');
    if (existingAlert) {
        existingAlert.remove();
    }
    
    // アラート要素を作成
    const alert = document.createElement('div');
    alert.className = `custom-alert alert-${type}`;
    alert.innerHTML = `
        <div class="alert-content">
            <span class="alert-message">${message}</span>
            <button class="alert-close">&times;</button>
        </div>
    `;
    
    // スタイルを追加
    alert.style.cssText = `
        position: fixed;
        top: 20px;
        right: 20px;
        z-index: 1000;
        background: ${type === 'success' ? '#4CAF50' : type === 'info' ? '#2196F3' : '#FF9800'};
        color: white;
        padding: 15px 20px;
        border-radius: 10px;
        box-shadow: 0 5px 15px rgba(0,0,0,0.3);
        transform: translateX(100%);
        transition: transform 0.3s ease;
        max-width: 300px;
        word-wrap: break-word;
    `;
    
    const alertContent = alert.querySelector('.alert-content');
    alertContent.style.cssText = `
        display: flex;
        align-items: center;
        justify-content: space-between;
        gap: 10px;
    `;
    
    const closeBtn = alert.querySelector('.alert-close');
    closeBtn.style.cssText = `
        background: none;
        border: none;
        color: white;
        font-size: 20px;
        cursor: pointer;
        padding: 0;
        width: 25px;
        height: 25px;
        display: flex;
        align-items: center;
        justify-content: center;
        border-radius: 50%;
        transition: background 0.2s ease;
    `;
    
    closeBtn.addEventListener('mouseenter', function() {
        this.style.background = 'rgba(255,255,255,0.2)';
    });
    
    closeBtn.addEventListener('mouseleave', function() {
        this.style.background = 'none';
    });
    
    // ドキュメントに追加
    document.body.appendChild(alert);
    
    // アニメーション表示
    setTimeout(() => {
        alert.style.transform = 'translateX(0)';
    }, 100);
    
    // 閉じるボタンのイベント
    closeBtn.addEventListener('click', function() {
        alert.style.transform = 'translateX(100%)';
        setTimeout(() => {
            if (alert.parentNode) {
                alert.parentNode.removeChild(alert);
            }
        }, 300);
    });
    
    // 自動で閉じる
    setTimeout(() => {
        if (alert.parentNode) {
            alert.style.transform = 'translateX(100%)';
            setTimeout(() => {
                if (alert.parentNode) {
                    alert.parentNode.removeChild(alert);
                }
            }, 300);
        }
    }, 4000);
}

// パーティクルエフェクト（プロフィール画像クリック時）
function createParticles() {
    const colors = ['#4CAF50', '#FF6B6B', '#FFD700', '#2196F3', '#FF9800'];
    
    for (let i = 0; i < 15; i++) {
        const particle = document.createElement('div');
        particle.style.cssText = `
            position: fixed;
            width: 8px;
            height: 8px;
            background: ${colors[Math.floor(Math.random() * colors.length)]};
            border-radius: 50%;
            pointer-events: none;
            z-index: 1000;
            left: 50%;
            top: 200px;
            transform: translate(-50%, -50%);
        `;
        
        document.body.appendChild(particle);
        
        // ランダムな方向に飛ばす
        const angle = (Math.PI * 2 * i) / 15;
        const velocity = 100 + Math.random() * 100;
        const vx = Math.cos(angle) * velocity;
        const vy = Math.sin(angle) * velocity;
        
        let x = 0;
        let y = 0;
        let opacity = 1;
        
        const animate = () => {
            x += vx * 0.02;
            y += vy * 0.02;
            opacity -= 0.02;
            
            particle.style.transform = `translate(calc(-50% + ${x}px), calc(-50% + ${y}px))`;
            particle.style.opacity = opacity;
            
            if (opacity > 0) {
                requestAnimationFrame(animate);
            } else {
                particle.remove();
            }
        };
        
        requestAnimationFrame(animate);
    }
}

// プロフィール画像クリック時にパーティクルも追加
document.addEventListener('DOMContentLoaded', function() {
    const profilePic = document.querySelector('.profile-pic');
    if (profilePic) {
        profilePic.addEventListener('click', function() {
            createParticles();
        });
    }
});
