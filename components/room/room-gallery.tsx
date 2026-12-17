import { useState } from "react";

const photos = [
  {
    name: "GasPod",
    caption: "삼각대에 설치한 센서 시제품",
    image: "/room/gaspod-photo.webp",
    alt: "삼각대에 설치한 아크릴 케이스 안의 GasPod 센서와 배선",
    role: "ESP32 펌웨어와 케이스 설계",
    text: "산소·일산화탄소·황화수소 농도와 온습도를 측정해 관제 서버에 보냅니다. 센서 값이 요동쳤을 때 접점, 전원, 접지를 따로 확인하고 회로를 납땜 모듈로 바꿨습니다.",
    note: "시제품의 방전 곡선을 직접 측정하고 배터리만 연결한 상태에서 무선 업데이트를 검증했습니다.",
  },
  {
    name: "AED-alert",
    caption: "케이스에 장착한 경광등",
    image: "/room/aed-alert-photo.webp",
    alt: "흰 케이스 위에 붉은 경광등을 설치한 AED-alert 실물",
    role: "라즈베리파이 경광등·부저 제작",
    text: "응급 상황이 발생하면 빛과 소리로 제세동기 위치를 알리는 장치입니다. 관제 서버의 경보 단계에 맞춰 LED와 부저를 작동시키고, 배터리와 패드의 교환 주기도 알리도록 구성했습니다.",
    note: "서버 조회가 끊기면 직전 경보 수준을 유지하고, 장치를 다시 켜면 알람 프로그램이 자동으로 시작됩니다.",
  },
] as const;

export function RoomGallery() {
  const [index, setIndex] = useState(0);
  const photo = photos[index];
  return (
    <section className="room-album" aria-label="선반의 장치 사진첩">
      <header className="album-heading" aria-live="polite">
        <h3>{photo.name}</h3>
        <p>{photo.role}</p>
      </header>
      <div className="album-spread">
        <figure className="room-instant">
          <img src={photo.image} width="470" height="470" alt={photo.alt} />
          <figcaption>{photo.caption}</figcaption>
        </figure>
        <div className="album-copy">
          <p>{photo.text}</p>
          <p>{photo.note}</p>
        </div>
      </div>
      <div className="room-album-nav">
        <button
          type="button"
          aria-label="이전 사진"
          onClick={() => setIndex((index + photos.length - 1) % photos.length)}
        >
          ‹
        </button>
        <span aria-label={photos.length + "장 중 " + (index + 1) + "번째"}>
          {index + 1} / {photos.length}
        </span>
        <button type="button" aria-label="다음 사진" onClick={() => setIndex((index + 1) % photos.length)}>
          ›
        </button>
      </div>
    </section>
  );
}
