import './HowToPlayModal.css'

export function HowToPlayModal({ onClose }: { onClose: () => void }) {
  return (
    <section className="how-to-play" role="dialog" aria-modal="true" aria-labelledby="how-to-play-title">
      <div className="how-to-play__panel">
        <h2 id="how-to-play-title">遊び方</h2>
        <ol className="how-to-play__list">
          <li><strong>パズルに挑戦</strong><p>絵画をクリックしてパズルを開き、単語タイルを選んで空欄に配置します。英語のことわざを完成させましょう。</p></li>
          <li><strong>報酬を手に入れる</strong><p>パズルを解くと、新しい単語やアイテムを入手できます。</p></li>
          <li><strong>アイテムを使う</strong><p>アイテムを入手した状態で、対応する場所をクリックすると変化が起こります。</p></li>
          <li><strong>自動セーブ</strong><p>ゲームの進行状況は自動で保存されます。タイトル画面のCONTINUEから再開できます。</p></li>
        </ol>
        <p className="how-to-play__note">注意：パズルを閉じると、配置した単語はリセットされます。</p>
        <button type="button" onClick={onClose}>閉じる</button>
      </div>
    </section>
  )
}
