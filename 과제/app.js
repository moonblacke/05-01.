const API_KEY = '3a536efb';

// 1. 회원가입 관련 기능
function openJoin() {
    document.getElementById('join-modal').style.display = 'flex';
}

function closeJoin() {
    document.getElementById('join-modal').style.display = 'none';
}

function saveUser() {
    const id = document.getElementById('join-id').value;
    const name = document.getElementById('join-name').value;

    if(!id || !name) {
        alert("아이디와 이름을 모두 입력하세요!");
        return;
    }

    localStorage.setItem('user', JSON.stringify({ id, name }));
    alert(name + "님, 가입을 환영합니다!");
    closeJoin();
}

// 2. 영화 검색 기능
async function searchMovies() {
    let word = document.getElementById('search-input').value.trim();
    if(!word) return;

    // 원본 영화 이름 대응
    if(word === "범죄도시" || word === "범죄의 도시") {
        word = "The Outlaws";
    }

    const res = await fetch(`https://omdbapi.com{API_KEY}&s=${word}`);
    const data = await res.json();

    if(data.Response === "True") {
        document.getElementById('movie-list').innerHTML = data.Search.map(m => `
            <div class="movie-card" onclick="getDetail('${m.imdbID}')">
                <img src="${m.Poster !== 'N/A' ? m.Poster : 'https://placeholder.com'}">
                <div style="padding:15px;">
                    <h4>${m.Title}</h4>
                    <p style="color:#777; font-size:12px; margin:5px 0 0 0;">${m.Year}</p>
                </div>
            </div>
        `).join('');
    } else {
        alert("결과가 없습니다: " + data.Error);
    }
}

// 3. 영화 상세 보기 기능
async function getDetail(id) {
    const res = await fetch(`https://omdbapi.com{API_KEY}&i=${id}&plot=full`);
    const m = await res.json();

    const detailDiv = document.getElementById('detail');
    detailDiv.style.display = 'block';
    detailDiv.innerHTML = `
        <div style="display:flex; gap:30px; align-items: flex-start;">
            <img src="${m.Poster !== 'N/A' ? m.Poster : 'https://placeholder.com'}" style="width:220px; border-radius:10px; box-shadow: 0 0 20px rgba(0,0,0,0.5);">
            <div style="flex:1;">
                <div style="display:flex; justify-content:space-between; align-items:center;">
                    <h2 style="font-size:32px; margin:0;">${m.Title}</h2>
                    <button onclick="document.getElementById('detail').style.display='none'" style="background:#555; color:white; border:none; padding:8px 15px; border-radius:5px; cursor:pointer;">닫기</button>
                </div>
                <p style="color:#e50914; font-weight:bold; margin:15px 0;">장르: ${m.Genre} | 감독: ${m.Director}</p>
                <p style="line-height:1.8; color:#ccc; font-size:16px;">${m.Plot}</p>
            </div>
        </div>
    `;
    window.scrollTo({ top: 500, behavior: 'smooth' });
}

// 엔터키 검색 지원
document.getElementById('search-input').addEventListener('keypress', (e) => {
    if(e.key === 'Enter') searchMovies();
});
