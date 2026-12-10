var groups = [
  { title: "Home", items: ["Home", "KLV: Choose My Meal", "My Favorites"] },
  { title: "Spend Less", items: ["Budget Cooking Guide","Save Food & Money","One Ingredient → Three Meals"] },
  { title: "Learn & Improve", items: ["Kitchen Words","Kitchen Equipment & Tools","Kitchen Tips & Tricks","Kitchen Quiz"] },
  { title: "Stay Safe", items: ["Kitchen Fire Safety","Food Safety & Prevention Guide","Used Cooking Oil — Do's & Don'ts"] },
  { title: "More", items: ["Community & Events"] } 
];
var PAGES = {};

PAGES["home"] = {
  group: "Home",
  html: `
  <div class="home-welcome">
    <div class="home-banner">
      <img src="https://uploads.onecompiler.io/43tjxwqya/44cjykqm3/pexels-kristina-snowasp-81019562-9986228.jpg" alt="Banner">
    </div>
  </div>

  <div class="home-about">
    <div class="home-intro-vid">
      <iframe src="https://drive.google.com/file/d/16970AozDXpFVfA3uBZrRgLgbgGoWPIH1/preview" frameborder="0" allow="autoplay; encrypted-media" allowfullscreen></iframe>
    </div>
    
    <div class="home-about-text">
      <h2>About The Channel</h2>
      <p>KLV is dedicated to helping students and beginners cook easy, delicious meals on a tight budget. Explore our channel for practical kitchen tips, affordable grocery guides, and quick recipes you can make anytime.</p>
    </div>
  </div>

  <div class="home-vision">
    <div class="home-vision-text">
      <h2>Our Vision</h2>
      <p>To build a supportive community where every student and beginner cook feels confident, resourceful, and inspired to prepare healthy, delicious meals—no matter how small their kitchen or budget.</p>
      
      <h2>Our Mission</h2>
      <p>To make everyday home cooking accessible and affordable by sharing step-by-step recipes, efficient kitchen habits, and budget-conscious ways to reduce food waste that anyone can master.</p>
    </div>
    
    <div class="home-vision-images">
      <div class="home-vision-img1">
        <img src="https://uploads.onecompiler.io/43tjxwqya/44cjykqm3/pexels-ron-lach-8357667.jpg" alt="Vision Image 1">
      </div>
      <div class="home-vision-img2">
        <img src="https://i.postimg.cc/25xR8Kyr/image-2.jpg" alt="Vision Image 2">
      </div>
    </div>
  </div>

  <div class="home-share">
    <h1>WHAT WE SHARE</h1>
    <div class="home-share-box">
      <p>Our guides and videos on Kitchen Life Vibes Channel are designed to take the stress out of everyday cooking. Here is what you will find across our channel and website:</p>
      <ul>
        <li><strong>Budget-Friendly Recipes:</strong> Step-by-step meals made with cheap, everyday ingredients that fit a student allowance.</li>
        <li><strong>Quick Meals:</strong> Fast, easy dishes you can cook between classes or after work without a huge mess.</li>
        <li><strong>Practical Kitchen Tips:</strong> Simple ways to keep food fresh longer, swap out missing ingredients, and avoid throwing away food.</li>
        <li><strong>Beginner Guides:</strong> Easy explanations of basic cooking terms that make recipes simple to follow.</li>
      </ul>
    </div>
  </div>

  <!-- MEET THE TEAM SECTION -->
  <div class="team-section">
    <h1>MEET THE TEAM</h1>
    
    <div class="team-accordion">
      
      <!-- MEMBER 1 -->
      <details class="team-card">
        <summary>GERARD STEVEN TRINIDAD</summary>
        <div class="team-content">
          <p class="team-roles"><strong>Roles:</strong> Project Lead, Developer, Lead Researcher, Intro Video Director & Website Lead Content Creator</p>
          <ul>
            <li>Led and conducted research on budget cooking strategies, food storage and waste reduction, essential culinary terms and equipment, kitchen fire and food hygiene safety, and proper used cooking oil disposal.</li>
            <li>Oversaw overall project direction, intro video production, content planning and strategy, and team research coordination.</li>
            <li>Directed the intro video, sourced video clips for it, and provided editing instructions and creative direction.</li>
            <li>Conceptualized, designed, and created the interactive KLV Choose My Meal and KLV Quiz web apps for the website.</li>
            <li>Sourced and curated images for the website.</li>
          </ul>
        </div>
      </details>

      <!-- MEMBER 2 -->
      <details class="team-card">
        <summary>ALEC XANDER SABRYNN DELA CRUZ</summary>
        <div class="team-content">
          <p class="team-roles"><strong>Roles:</strong> Web Designer, Developer, Intro Video Editor, Researcher & Website Content Creator</p>
          <ul>
            <li>Designed, developed, and implemented the complete Kitchen Life Vibes Channel web interface layout, global navigation system (left-side page tabs, dropdown sub-menus, mobile drawer menu, breadcrumb trail, and back-to-top button), and scroll-reveal section cards.</li>
            <li>Built and integrated interactive webpage components across the site, including video and community photo carousels (with lightbox modal), interactive checklists, tabbed lists, expandable cards, A–Z/search filters, accordions, and comparison tabs.</li>
            <li>Sourced video clips and produced and edited the intro video.</li>
            <li>Contributed to research efforts.</li>
            <li>Sourced and curated images for the website.</li>
          </ul>
        </div>
      </details>

      <!-- MEMBER 3 (THE REST OF THE TEAM) -->
      <details class="team-card">
        <summary>RESEARCHERS & WEBSITE CONTENT CONTRIBUTORS</summary>
        <div class="team-content">
          <p class="team-roles"><strong>Contributors:</strong> Rod Andrey Perol, Jerusalem Zia Salas, Rhiana Ang, Nathan Andrew Lamagna, John Daniel Bullanday (Minimal Participation)</p>
          <ul>
            <li>Assisted with research gathering and proposed prospective video segment ideas.</li>
            <li>Sourced image examples and curated visual reference assets for initial channel budget recipes.</li>
            <li>Participated in research and YouTube cooking video analysis.</li>
          </ul>
        </div>
      </details>

    </div>
  </div>`
};
PAGES["klv-choose-my-meal"] = { 
  group:"Home", 
  html:`
  <div class="meal-app-wrapper">
    <div class="meal-header">
      <h1>KLV Choose My Meal</h1>
      <p>Random Meal Generator</p>
    </div>
    
    <div class="meal-container">
      <div class="meal-section">
        <h3> User Profile Name</h3>
        <input type="text" class="meal-input" id="mealUserName" placeholder="Type Your Name Here (Required)">
      </div>

      <div class="meal-section">
        <h3> Select Portion Size</h3>
        <div class="portion-grid">
          <button class="portion-btn active" onclick="window.setMealPortion(2, this)">1-2 Persons</button>
          <button class="portion-btn" onclick="window.setMealPortion(4, this)">3-4 Persons</button>
          <button class="portion-btn" onclick="window.setMealPortion(6, this)">5-6 Persons</button>
        </div>
      </div>

      <div class="meal-section">
        <h3> Select Meals</h3>
        <label class="meal-checkbox"><input type="checkbox" class="meal-type" value="breakfast" checked> Breakfast (Almusan)</label>
        <label class="meal-checkbox"><input type="checkbox" class="meal-type" value="lunch" checked> Lunch (Tanghalian)</label>
        <label class="meal-checkbox"><input type="checkbox" class="meal-type" value="snacks" checked> Snacks (Meryenda)</label>
        <label class="meal-checkbox"><input type="checkbox" class="meal-type" value="dinner" checked> Dinner (Hapunan)</label>
      </div>

      <div style="text-align:center;">
        <h2 style="color:var(--red); font-size:1.5rem; margin-bottom:10px;">What Should We Cook Today?</h2>
        <button class="generate-btn" onclick="window.generateKLVMeal()">CHOOSE MY MEAL</button>
      </div>

      <div class="result-card" id="mealResultCard">
        <h2 id="resMealName">Meal Name</h2>
        <p id="resMealEnglish" style="color:#666; font-style:italic; margin-bottom:12px;">English Translation</p>
        
        <div class="result-meta">
          <span class="result-badge time" id="resMealTime">⏱ 30 mins</span>
          <span class="result-badge budget" id="resMealBudget">₱ Budget Friendly</span>
          <span class="result-badge" id="resMealPortion">For 2</span>
        </div>

        <div class="result-desc" id="resMealDesc">Description goes here...</div>

        <h3 style="color:var(--deep); margin-bottom:10px; font-size:1.1rem;">Ingredients</h3>
        <ul class="result-ingredients" id="resMealIngredients"></ul>

        <h3 style="color:var(--deep); margin-bottom:10px; font-size:1.1rem;">Instructions</h3>
        <p id="resMealSteps" style="font-size:0.95rem; line-height:1.6; color:#444;"></p>

        <button class="save-btn" onclick="window.saveMealToFavorites()">⭐ Save to Favorites</button>
      </div>
    </div>
  </div>`
};

PAGES["about-the-channel"] = { group:"Home", html:`<h1>About The Channel</h1><p>KLV is dedicated to helping students and beginners cook easy, delicious meals on a tight budget.</p>` };
PAGES["our-vision"] = { group:"Home", html:`<h1>Our Vision</h1><p>To build a supportive community where every student and beginner cook feels confident and inspired.</p>` };
PAGES["our-mission"] = { group:"Home", html:`<h1>Our Mission</h1><p>To make everyday home cooking accessible and affordable by sharing step-by-step recipes.</p>` };
PAGES["what-we-share"] = { group:"Home", html:`<h1>What We Share</h1><div class="card"><strong>Budget-Friendly Recipes</strong><p>Meals made with cheap ingredients.</p></div><div class="card"><strong>Quick Meals</strong><p>Fast, easy dishes.</p></div><div class="card"><strong>Practical Kitchen Tips</strong><p>Keep food fresh longer.</p></div><div class="card"><strong>Beginner Guides</strong><p>Easy explanations of basic cooking terms.</p></div>` };

PAGES["budget-cooking-guide"] = {
  group:"Spend Less",
  html:`<h1>Budget Cooking Guide</h1>
  <p class="lead">Simple grocery habits keep your pantry stocked without draining your allowance.</p>
  <div class="guide-grid">
    <div class="guide-card"><div class="guide-num">1</div><div class="guide-content"><h3>Check Your Pantry First</h3><p>Look through what you already have before buying anything new so you avoid duplicates.</p></div></div>
    <div class="guide-card"><div class="guide-num">2</div><div class="guide-content"><h3>Stick to a Written Grocery List</h3><p>Plan 3–4 meals for the week and buy only what is on your list.</p></div></div>
    <div class="guide-card"><div class="guide-num">3</div><div class="guide-content"><h3>Buy Versatile Ingredients</h3><p>Focus on low-cost, filling items you can use in many dishes—eggs, rice, potatoes, canned tuna.</p></div></div>
    <div class="guide-card"><div class="guide-num">4</div><div class="guide-content"><h3>Do Not Overbuy Perishables</h3><p>Only buy fresh items you can cook within 3–5 days.</p></div></div>
    <div class="guide-card"><div class="guide-num">5</div><div class="guide-content"><h3>Buy Seasonal Produce</h3><p>In-season fruits and vegetables are fresher and cheaper than out-of-season items.</p></div></div>
  </div>`
};

PAGES["save-food-money"] = { 
  group:"Spend Less", 
  html:`<h1>Save Food &amp; Money</h1><p class="lead">Choose a stage to focus on one list at a time. Click a step to see the visual guide.</p>
  <div class="tabs folder-tabs" data-tabs>
    <button class="active" data-tab="storing">Storing</button><button data-tab="preparing">Preparing</button><button data-tab="cooking">Cooking</button>
  </div>
  
  <div data-panel="storing" class="tab-content">
    <div class="image-gallery-layout">
      <ul class="gallery-list" data-gallery="storing">
        <!-- PASTE YOUR 5 IMAGE LINKS IN THE data-img="" BELOW -->
        <li class="gallery-item active" data-title="Airtight Containers" data-img="https://i.postimg.cc/pTZR1kwz/containers-2.jpg">Keep dry goods and leftovers in airtight containers to prevent spoilage.</li>
        <li class="gallery-item" data-title="Refrigerate Greens" data-img="https://i.postimg.cc/4302BG0y/pexels-fotios-photos-35594805.jpg">Refrigerate leafy greens, berries, and most vegetables—keep potatoes, onions, garlic in a cool, dry pantry.</li>
        <li class="gallery-item" data-title="Expiration Dates" data-img="https://i.postimg.cc/hjxssdxH/pexels-towfiqu-barbhuiya-3440682-15038479.jpg">Check expiration dates before storing; place older items in front.</li>
        <li class="gallery-item" data-title="Raw Meat Storage" data-img="https://i.postimg.cc/vHm9HnTf/how-to-store-beef-in-the-refrigerator.avif">Store raw meat on the bottom shelf, separate from cooked food.</li>
        <li class="gallery-item" data-title="FIFO Method" data-img="https://i.postimg.cc/k577qQMt/pexels-cottonbro-5590955.jpg">Follow First In, First Out (FIFO): use older ingredients before opening new ones.</li>
      </ul>
      <div class="gallery-preview">
        <h3 id="storing-title">Airtight Containers</h3>
        <div class="gallery-img-box" id="storing-img"></div>
      </div>
    </div>
  </div>

  <div data-panel="preparing" class="tab-content" hidden>
    <div class="image-gallery-layout">
      <ul class="gallery-list" data-gallery="preparing">
        <!-- PASTE YOUR 5 IMAGE LINKS IN THE data-img="" BELOW -->
        <li class="gallery-item active" data-title="Wash Produce" data-img="https://i.postimg.cc/yNfxGQhW/pexels-arina-krasnikova-6654113.jpg">Wash fruits and vegetables right before eating or cooking.</li>
        <li class="gallery-item" data-title="Portion Control" data-img="https://i.postimg.cc/52sf9HHf/pexels-gustavo-fring-5622189.jpg">Prep only the portion you plan to cook.</li>
        <li class="gallery-item" data-title="Scrub, Don't Peel" data-img="https://i.postimg.cc/DzGpjH3g/pexels-ninh-tien-dat-393934339-28625596.jpg">Scrub rather than heavily peel potatoes and carrots—skins hold nutrients.</li>
        <li class="gallery-item" data-title="Save Scraps" data-img="https://i.postimg.cc/vmXxsHyf/pexels-trileafu-35447711.jpg">Save leftover chopped vegetables, herbs, or meat scraps for fried rice or soup.</li>
        <li class="gallery-item" data-title="Plan Meals" data-img="https://i.postimg.cc/hv8f2S2K/grocery-list-18456391.webp">Plan your meals before buying groceries.</li>
      </ul>
      <div class="gallery-preview">
        <h3 id="preparing-title">Wash Produce</h3>
        <div class="gallery-img-box" id="preparing-img"></div>
      </div>
    </div>
  </div>

  <div data-panel="cooking" class="tab-content" hidden>
    <div class="image-gallery-layout">
      <ul class="gallery-list" data-gallery="cooking">
        <!-- PASTE YOUR 4 IMAGE LINKS IN THE data-img="" BELOW -->
        <li class="gallery-item active" data-title="Cook What You Need" data-img="https://i.postimg.cc/cCDNx2Hm/pexels-laura-oliveira-2156849568-34429584.jpg">Cook only the amount of food you need for your meal.</li>
        <li class="gallery-item" data-title="Repurpose Leftovers" data-img="https://i.postimg.cc/Fs2ByN21/How-to-cook-adobo-rice.jpg">Repurpose leftovers into new dishes (e.g., adobo into fried rice).</li>
        <li class="gallery-item" data-title="Measure Accurately" data-img="https://i.postimg.cc/Df4D8SNn/images.jpg">Measure ingredients accurately so you don't ruin a dish.</li>
        <li class="gallery-item" data-title="Chill Quickly" data-img="https://i.postimg.cc/13bVRYVy/How-long-can-you-keep-leftovers-in-the-refrigerator-1.webp">Refrigerate cooled leftovers within 2 hours.</li>
      </ul>
      <div class="gallery-preview">
        <h3 id="cooking-title">Cook What You Need</h3>
        <div class="gallery-img-box" id="cooking-img"></div>
      </div>
    </div>
  </div>`
};

PAGES["one-ingredient-to-three-meals"] = { 
  group:"Spend Less", 
  html:`<h1>One Ingredient → Three Meals</h1><p class="lead">Turn one basic ingredient into three completely different meals. Hover or click a dish to see its name.</p>
  
  <div class="zigzag-row">
    <div class="zigzag-text"><h2>Eggs</h2></div>
    <div class="zigzag-images">
      <!-- ADD YOUR EGG IMAGE LINKS HERE -->
      <div class="meal-box"><img src="https://i.postimg.cc/hvHRQxLG/egg-1.jpg"><div class="meal-title">Savory Oats with Soft Egg</div></div>
      <div class="meal-box"><img src="https://i.postimg.cc/Y2832Mr2/egg-2-revised.jpg"><div class="meal-title">Veggie Omelet or Frittata</div></div>
      <div class="meal-box"><img src="https://i.postimg.cc/5yWZx1bm/egg-3.jpg"><div class="meal-title">Egg Salad on Whole-Grain Bread</div></div>
    </div>
  </div>

  <div class="zigzag-row reverse">
    <div class="zigzag-text"><h2>Canned Tuna</h2></div>
    <div class="zigzag-images">
      <!-- ADD YOUR CANNED TUNA IMAGE LINKS HERE -->
      <div class="meal-box"><img src="https://i.postimg.cc/XN8pTvVP/canned-tuna-1-rvs.jpg"><div class="meal-title">Tuna & Veggie Patties</div></div>
      <div class="meal-box"><img src="https://i.postimg.cc/3Np9xDnW/canned-tuna-fr.jpg"><div class="meal-title">Spicy Tuna Rice or Grain Bowls</div></div>
      <div class="meal-box"><img src="https://i.postimg.cc/D0gJ6vzp/canned-tuna-3.jpg"><div class="meal-title">Tuna Pasta with Greens or Peas</div></div>
    </div>
  </div>

  <div class="zigzag-row">
    <div class="zigzag-text"><h2>Potatoes</h2></div>
    <div class="zigzag-images">
      <!-- ADD YOUR POTATO IMAGE LINKS HERE -->
      <div class="meal-box"><img src="https://i.postimg.cc/W1jjjGXJ/potato-1.jpg"><div class="meal-title">Simple Potato Soup</div></div>
      <div class="meal-box"><img src="https://i.postimg.cc/vmBJH39y/potato-2.jpg"><div class="meal-title">Grated Potato Patties / Fritters</div></div>
      <div class="meal-box"><img src="https://i.postimg.cc/g0n7PrFR/potato-3.jpg"><div class="meal-title">Crispy Roasted or Pan-Fried Chunks</div></div>
    </div>
  </div>`
};

PAGES["kitchen-words"] = { 
  group:"Learn & Improve", 
  html:`<h1>Kitchen Words</h1>
  <p class="lead">Search or pick a letter to jump to that section.</p>
  <div style="display:flex; flex-wrap:wrap; gap:10px; margin-bottom:24px; align-items:center;">
    <input class="search" id="wordSearch" placeholder="Search a word…" style="max-width:300px; margin:0; padding:12px 20px; border-radius:99px; border:2px solid var(--line);">
    <div class="az" id="azFilter" style="margin:0; display:flex; flex-wrap:wrap; gap:6px;"></div>
  </div>
  <div class="kw-feed-wrapper" id="wordListRight"></div>`
};

PAGES["kitchen-equipment-tools"] = { 
  group:"Learn & Improve", 
  html:`<h1>Kitchen Equipment &amp; Tools</h1>
  <p class="lead">You do not need an expensive kitchen to cook great food. These essentials make preparing student meals fast, easy, and stress-free:</p>
  
  <h2>Cooking Basics</h2>
  <div class="equipment-grid">
    <div class="equipment-card">
      <div class="equipment-img-box"><img src="https://i.postimg.cc/5N8YnmXW/non-stick-pan-2.jpg"></div>
      <div class="equipment-text"><h3>Non-Stick Skillet (Frying Pan)</h3><p>Best for frying eggs, sautéing vegetables, and making one-pan meals. Use wooden or silicone utensils to protect the coating.</p></div>
    </div>
    <div class="equipment-card">
      <div class="equipment-img-box"><img src="https://i.postimg.cc/xdX9F066/medium-pot.avif"></div>
      <div class="equipment-text"><h3>Medium Saucepan with Lid</h3><p>Used for boiling pasta or noodles, simmering soups, and heating sauces.</p></div>
    </div>
    <div class="equipment-card">
      <div class="equipment-img-box"><img src="https://i.postimg.cc/d0yzyDWf/rice-cooker.jpg"></div>
      <div class="equipment-text"><h3>Rice Cooker</h3><p>Cooks rice automatically and can also be used to steam vegetables, boil eggs, or make simple one-pot meals.</p></div>
    </div>
  </div>

  <h2>Prep Tools</h2>
  <div class="equipment-grid">
    <div class="equipment-card">
      <div class="equipment-img-box"><img src="https://i.postimg.cc/qqbmYdbY/chefs-knife.jpg"></div>
      <div class="equipment-text"><h3>Chef's Knife</h3><p>One sharp chef's knife handles almost all chopping, slicing, and mincing tasks safely.</p></div>
    </div>
    <div class="equipment-card">
      <div class="equipment-img-box"><img src="https://i.postimg.cc/x84R53qV/cutting-board.jpg"></div>
      <div class="equipment-text"><h3>Cutting Board</h3><p>Protects countertops and keeps knife blades sharp. Use separate boards for raw meat and fresh produce.</p></div>
    </div>
    <div class="equipment-card">
      <div class="equipment-img-box"><img src="https://i.postimg.cc/9069z8rc/mixing-bowls.jpg"></div>
      <div class="equipment-text"><h3>Mixing Bowls</h3><p>Used for marinating meat, tossing salads, whisking eggs, and holding prepped ingredients.</p></div>
    </div>
  </div>

  <h2>Utensils &amp; Storage</h2>
  <div class="equipment-grid">
    <div class="equipment-card">
      <div class="equipment-img-box"><img src="https://i.postimg.cc/kMby8zdQ/silicon-and-wood.jpg"></div>
      <div class="equipment-text"><h3>Silicone Spatula &amp; Wooden Spoon</h3><p>Safe for non-stick cookware and great for stirring, flipping, and scraping sauces.</p></div>
    </div>
    <div class="equipment-card">
      <div class="equipment-img-box"><img src="https://i.postimg.cc/pXBzJtcb/tongs.png"></div>
      <div class="equipment-text"><h3>Kitchen Tongs</h3><p>Lets you grip and flip hot food safely.</p></div>
    </div>
    <div class="equipment-card">
      <div class="equipment-img-box"><img src="https://i.postimg.cc/50vFYcQr/colander.jpg"></div>
      <div class="equipment-text"><h3>Colander (Strainer)</h3><p>Used for draining pasta and rinsing rice, fruits, and vegetables.</p></div>
    </div>
    <div class="equipment-card">
      <div class="equipment-img-box"><img src="https://i.postimg.cc/15MVNr4w/measuring.jpg"></div>
      <div class="equipment-text"><h3>Measuring Cups &amp; Spoons</h3><p>Helps you follow recipes accurately.</p></div>
    </div>
    <div class="equipment-card">
      <div class="equipment-img-box"><img src="https://i.postimg.cc/pTNmt01v/containers.jpg"></div>
      <div class="equipment-text"><h3>Airtight Containers</h3><p>Keeps leftovers fresh in the fridge and protects dry goods from pests and moisture.</p></div>
    </div>
  </div>`
};

PAGES["kitchen-tips-tricks"] = { 
  group:"Learn & Improve", 
  html:`<h1>Kitchen Tips &amp; Tricks</h1>
  <div class="tips-layout">
    <div class="tips-column">
      <h3>Prep &amp; Cooking Tips</h3>
      <div class="tip-card"><div class="tip-dot"></div><div class="tip-text"><strong>Read the full recipe first:</strong> Check all ingredients and steps before turning on the stove.</div></div>
      <div class="tip-card"><div class="tip-dot"></div><div class="tip-text"><strong>Practice <em>Mise en Place</em> (Prep Ahead):</strong> Chop all vegetables and measure seasonings before heating your pan so food does not burn while you prep.</div></div>
      <div class="tip-card"><div class="tip-dot"></div><div class="tip-text"><strong>Use a scrap bowl:</strong> Keep a bowl on the counter for vegetable peels and wrappers while prepping to save trips to the trash bin.</div></div>
      <div class="tip-card"><div class="tip-dot"></div><div class="tip-text"><strong>Season as you go:</strong> Add small amounts of salt and seasoning during cooking instead of all at the end.</div></div>
    </div>
    <div class="tips-column">
      <h3>Cleaning Tips</h3>
      <div class="tip-card"><div class="tip-dot"></div><div class="tip-text">Clean and wash utensils while waiting for water to boil or food to simmer.</div></div>
      <div class="tip-card"><div class="tip-dot"></div><div class="tip-text">Wipe up spills right away to prevent slips and sticky messes.</div></div>
      <div class="tip-card"><div class="tip-dot"></div><div class="tip-text">Keep the sink empty before you start cooking so you have room to drain pasta or rinse tools.</div></div>
      <div class="tip-card"><div class="tip-dot"></div><div class="tip-text">Dry knives right after washing to prevent rust and keep the blade sharp.</div></div>
      <div class="tip-card"><div class="tip-dot"></div><div class="tip-text">Empty the trash bin regularly to avoid odors and pests.</div></div>
      <div class="tip-card"><div class="tip-dot"></div><div class="tip-text">Clean stovetops and appliances only after they have completely cooled down.</div></div>
    </div>
  </div>`
};

PAGES["kitchen-quiz"] = { 
  group:"Learn & Improve", 
  html:`
  <style>
    .klv-quiz-wrapper { font-family: 'Inter', system-ui, sans-serif; color: #1e293b; max-width: 1400px; margin: 0 auto; background: #fff; border-radius: 1.5rem; box-shadow: 0 10px 30px rgba(0,0,0,0.08); border: 1px solid #e2e8f0; overflow: hidden; }
    .klv-quiz-header { background: #ffefef; padding: 40px 30px; text-align: center; border-bottom: 1px solid #ffefef; }
    .klv-quiz-header h1 { color: #dc2626; font-size: 4rem; font-weight: 900; text-transform: uppercase; margin: 0; letter-spacing: 2px; }
    .klv-quiz-header p { color: #475569; font-size: 1.5rem; margin-top: 8px; font-weight: 500; }
    .klv-quiz-body { padding: 40px; }
    .klv-title { text-align: center; font-size: 2rem; font-weight: 800; margin-bottom: 12px; color: #0f172a; }
    .klv-subtitle { text-align: center; color: #64748b; font-size: 1.1rem; margin-bottom: 40px; }
    
    .klv-btn { display: flex; width: 100%; align-items: center; justify-content: space-between; background: #fff; border: 2px solid #e2e8f0; padding: 24px; border-radius: 16px; margin-bottom: 16px; font-weight: 700; cursor: pointer; transition: all 0.2s; text-align: left; }
    .klv-btn:hover { background: #fef2f2; border-color: #ef4444; transform: translateY(-3px); box-shadow: 0 4px 12px rgba(239,68,68,0.1); }
    .klv-btn .level-num { width: 56px; height: 56px; border-radius: 12px; display: flex; align-items: center; justify-content: center; font-size: 1.5rem; font-weight: 900; margin-right: 20px; flex-shrink: 0; }
    .klv-btn .level-text h3 { font-size: 1.25rem; margin: 0 0 4px 0; color: #0f172a; }
    .klv-btn .level-text p { font-size: 0.9rem; color: #64748b; margin: 0; font-weight: 400; }
    
    .klv-option { display: block; width: 100%; text-align: left; background: #fff; border: 2px solid #e2e8f0; padding: 20px 24px; border-radius: 12px; margin-bottom: 16px; font-size: 1.1rem; font-weight: 600; cursor: pointer; transition: all 0.2s; color: #334155; }
    .klv-option:hover:not(.disabled) { border-color: #ef4444; background: #fef2f2; transform: translateY(-2px); }
    .klv-option.correct { background: #f0fdf4 !important; border-color: #22c55e !important; color: #15803d !important; }
    .klv-option.incorrect { background: #fef2f2 !important; border-color: #ef4444 !important; color: #b91c1c !important; }
    .klv-option.disabled { cursor: not-allowed; opacity: 0.9; }
    
    .klv-feedback { margin-top: 30px; padding: 24px; border-radius: 16px; border: 1px solid #e2e8f0; background: #f8fafc; display: none; font-size: 1.1rem; }
    .klv-next-btn { display: none; width: 100%; background: #0f172a; color: #fff; font-size: 1.2rem; font-weight: 700; padding: 20px; border-radius: 12px; margin-top: 30px; cursor: pointer; text-align: center; border: none; transition: background 0.2s; }
    .klv-next-btn:hover { background: #334155; }
    
    .klv-header-bar { display: flex; justify-content: space-between; align-items: center; margin-bottom: 20px; border-bottom: 2px solid #e2e8f0; padding-bottom: 20px; }
    .klv-progress-text { font-size: 1rem; font-weight: 800; color: #64748b; text-transform: uppercase; letter-spacing: 1px; }
    .klv-score-tracker { font-size: 1.1rem; font-weight: 900; color: #0f172a; }
    
    .klv-progress-bar { height: 12px; background: #f1f5f9; border-radius: 6px; margin-bottom: 40px; overflow: hidden; display: none; }
    .klv-progress-fill { height: 100%; background: #dc2626; width: 0%; transition: width 0.3s ease; }
    
    .klv-question { font-size: 1.8rem; font-weight: 800; margin-bottom: 30px; line-height: 1.3; color: #0f172a; }
    
    .klv-score-card { text-align: center; padding: 20px 0; display: none; }
    .klv-score-card h2 { font-size: 2.5rem; font-weight: 900; margin-bottom: 12px; color: #0f172a; }
    .klv-score-box { background: #f8fafc; border: 2px solid #e2e8f0; padding: 40px; border-radius: 24px; display: inline-block; width: 100%; max-width: 400px; margin: 24px auto; }
    .klv-score-box h3 { font-size: 5rem; color: #dc2626; font-weight: 900; margin: 0; line-height: 1; }
    .klv-score-box .percent { font-size: 1.5rem; font-weight: 800; color: #475569; margin-top: 12px; }
    .klv-badge { font-size: 1.1rem; background: #fff; border: 2px solid #e2e8f0; padding: 12px 24px; border-radius: 12px; display: inline-block; font-weight: 700; margin-top: 24px; color: #0f172a; }
  </style>

  <div class="klv-quiz-wrapper" id="quizApp">
    <div class="klv-quiz-header">
      <h1>KLV Kitchen Quiz</h1>
      <p>Master Food Safety, Knife Skills & Culinary Techniques</p>
    </div>

    <div class="klv-quiz-body">
      <div id="qLevelMenu">
        <h2 class="klv-title">Select Difficulty Level</h2>
        <p class="klv-subtitle">Choose your challenge level to begin the training module session:</p>
        
        <button type="button" class="klv-btn" onclick="window.klvStartQuiz(1)">
          <div style="display:flex; align-items:center;">
            <div class="level-num" style="background:#dcfce7; color:#16a34a;">1</div>
            <div class="level-text">
              <h3>Level 1: Fundamentals & Safety</h3>
              <p>Kitchen hygiene, basic terms & core safety rules</p>
            </div>
          </div>
          <span style="color:#94a3b8; font-size:1.5rem;">❯</span>
        </button>

        <button type="button" class="klv-btn" onclick="window.klvStartQuiz(2)">
          <div style="display:flex; align-items:center;">
            <div class="level-num" style="background:#fef3c7; color:#d97706;">2</div>
            <div class="level-text">
              <h3>Level 2: Prep & Techniques</h3>
              <p>Cutting styles, baking rules & intermediate methods</p>
            </div>
          </div>
          <span style="color:#94a3b8; font-size:1.5rem;">❯</span>
        </button>

        <button type="button" class="klv-btn" onclick="window.klvStartQuiz(3)">
          <div style="display:flex; align-items:center;">
            <div class="level-num" style="background:#fee2e2; color:#dc2626;">3</div>
            <div class="level-text">
              <h3>Level 3: Master Culinary Science</h3>
              <p>Mother sauces, emulsions, stocks & deep culinary theory</p>
            </div>
          </div>
          <span style="color:#94a3b8; font-size:1.5rem;">❯</span>
        </button>
      </div>

      <div id="qQuizArea" style="display:none;">
        <div class="klv-header-bar">
          <span id="qProgressText" class="klv-progress-text">Question 1 of 5</span>
          <div style="display:flex; align-items:center; gap:16px;">
            <button type="button" onclick="window.klvReturnToMenu()" style="background:none; border:none; color:#94a3b8; text-decoration:underline; cursor:pointer; font-size:0.9rem; font-weight:600;">Switch Level</button>
            <span id="qScoreTracker" class="klv-score-tracker">Score: 0</span>
          </div>
        </div>
        
        <div class="klv-progress-bar" id="qProgressBarBg" style="display:block;">
          <div class="klv-progress-fill" id="qProgressBar"></div>
        </div>

        <h2 id="qQuestionText" class="klv-question">Loading question...</h2>
        <div id="qOptionsContainer"></div>

        <div class="klv-feedback" id="qFeedbackBox">
          <div id="qFeedbackTitle" style="font-weight:900; font-size:1.2rem; margin-bottom:12px;"></div>
          <p id="qExplanationText" style="line-height:1.6; color:#334155; margin:0;"></p>
        </div>

        <button type="button" class="klv-next-btn" id="qNextBtn" onclick="window.klvNextQuestion()">Next Question ❯</button>
      </div>

      <div id="qScoreCard" class="klv-score-card">
        <div style="font-size:5rem; margin-bottom:16px;">🏆</div>
        <h2>Quiz Completed!</h2>
        <p style="color:#64748b; font-size:1.1rem;">Here is how you performed on this level session:</p>
        <div class="klv-score-box">
          <h3 id="qFinalScoreText">0 / 5</h3>
          <div id="qPercentageText" class="percent">(0%)</div>
          <div id="qPerformanceBadge" class="klv-badge"></div>
        </div>
        <button type="button" class="klv-next-btn" style="background:#dc2626; display:inline-block; width:100%; margin-bottom:12px;" onclick="window.klvRestartQuiz()">Play Again (New Questions) 🔄</button>
        <button type="button" class="klv-next-btn" style="background:#f1f5f9; color:#334155; display:inline-block; width:100%;" onclick="window.klvReturnToMenu()">Switch Level</button>
      </div>
    </div>
  </div>`
};

PAGES["kitchen-fire-safety"] = { 
  group:"Stay Safe", 
  html:`<h1>Kitchen Fire Safety</h1>
  <div class="fire-safety-grid">
      
      <div class="safety-card">
        <div class="safety-img-box">
          <!-- ADD YOUR IMAGE LINK BELOW -->
          <img src="https://i.postimg.cc/7YByk7pX/Stay-at-the-Stove.jpg" alt="Stay at the Stove">
        </div>
        <div class="safety-content">
          <h4>Stay at the Stove</h4>
          <p>Never leave cooking food unattended on an active stove. Keep flammable items (dish towels, paper towels, plastic bags) away from burners.</p>
        </div>
      </div>

      <div class="safety-card">
        <div class="safety-img-box">
          <!-- ADD YOUR IMAGE LINK BELOW -->
          <img src="https://i.postimg.cc/2SMRqYj8/Handle-Hot-Pans-Safely.jpg" alt="Handle Hot Pans">
        </div>
        <div class="safety-content">
          <h4>Handle Hot Pans Safely</h4>
          <p>Turn pot and pan handles inward so they cannot be knocked over. Never carry a burning pan across the kitchen.</p>
        </div>
      </div>

      <div class="safety-card">
        <div class="safety-img-box">
          <!-- ADD YOUR IMAGE LINK BELOW -->
          <img src="https://i.postimg.cc/dth5hyhf/smother.jpg" alt="Grease & Gas Fires">
        </div>
        <div class="safety-content">
          <h4>Grease & Gas Fires</h4>
          <p>Never pour water on a grease fire—smother it with a metal lid or baking soda. Check gas hoses regularly for leaks.</p>
        </div>
      </div>

      <div class="safety-card">
        <div class="safety-img-box">
          <!-- ADD YOUR IMAGE LINK BELOW -->
          <img src="https://i.postimg.cc/K8Rhvjbm/Clothing-and-Appliances.jpg" alt="Clothing & Appliances">
        </div>
        <div class="safety-content">
          <h4>Clothing & Appliances</h4>
          <p>Wear fitted clothing—avoid loose sleeves near open flames. Clean grease buildup from stovetops and exhaust fans regularly.</p>
        </div>
      </div>

      <div class="safety-card">
        <div class="safety-img-box">
          <!-- ADD YOUR IMAGE LINK BELOW -->
          <img src="https://i.postimg.cc/Dw83y0hf/Safety-Equipment.jpg" alt="Safety Equipment">
        </div>
        <div class="safety-content">
          <h4>Safety Equipment</h4>
          <p>Keep an ABC fire extinguisher or fire blanket within easy reach. Turn off the stove and LPG tank valve after cooking.</p>
        </div>
      </div>

      <div class="safety-card">
        <div class="safety-img-box">
          <!-- ADD YOUR IMAGE LINK BELOW -->
          <img src="https://i.postimg.cc/L8wKqS4H/Keep-Kids-and-Pets-Safe.jpg" alt="Keep Kids & Pets Safe">
        </div>
        <div class="safety-content">
          <h4>Keep Kids & Pets Safe</h4>
          <p>Keep children and pets away from hot stoves. Check gas hoses and connections regularly for leaks using soapy water.</p>
        </div>
      </div>

  </div>`
};
PAGES["food-safety-prevention-guide"] = { 
  group:"Stay Safe", 
  html:`<h1>Food Safety &amp; Prevention Guide</h1>
  <p class="lead">Follow these basic food hygiene rules to prevent foodborne illness (food poisoning):</p>
  <div class="fire-safety-grid">
      
      <div class="safety-card">
        <div class="safety-img-box">
          <img src="https://i.postimg.cc/nzzrtnPx/Wash-Hands-Surfaces.jpg" alt="Wash Hands">
        </div>
        <div class="safety-content">
          <h4>Wash Hands & Surfaces</h4>
          <p>Wash hands with soap and water for 20 seconds before handling food, and sanitize countertops and boards after prepping raw meat.</p>
        </div>
      </div>

      <div class="safety-card">
        <div class="safety-img-box">
          <img src="https://i.postimg.cc/Y9XYBn21/Avoid.jpg" alt="Cross Contamination">
        </div>
        <div class="safety-content">
          <h4>Prevent Cross-Contamination</h4>
          <p>Use separate cutting boards and knives for raw meat and ready-to-eat foods like fruits and vegetables.</p>
        </div>
      </div>

      <div class="safety-card">
        <div class="safety-img-box">
          <img src="https://i.postimg.cc/HWhXShhD/Wash-Produce.jpg" alt="Wash Produce">
        </div>
        <div class="safety-content">
          <h4>Wash Produce</h4>
          <p>Rinse fruits and vegetables under clean running water before peeling or cutting.</p>
        </div>
      </div>

      <div class="safety-card">
        <div class="safety-img-box">
          <img src="https://i.postimg.cc/d0wykPLS/Cook-to-Safe-Internal-Temperatures.jpg" alt="Safe Temperatures">
        </div>
        <div class="safety-content">
          <h4>Cook to Safe Internal Temperatures</h4>
          <p>Cook poultry, pork, and seafood thoroughly—never eat raw or undercooked meat.</p>
        </div>
      </div>

      <div class="safety-card">
        <div class="safety-img-box">
          <img src="https://i.postimg.cc/50tQgB5F/Check-Labels-Expiration-Dates.jpg" alt="Check Labels">
        </div>
        <div class="safety-content">
          <h4>Check Labels & Expiration Dates</h4>
          <p>Inspect packaging and Use By dates before buying or eating food. Discard anything that smells sour, looks slimy, or shows mold.</p>
        </div>
      </div>

      <div class="safety-card">
        <div class="safety-img-box">
          <img src="https://i.postimg.cc/3R6NZPJP/Refrigerate-Promptly.jpg" alt="Refrigerate">
        </div>
        <div class="safety-content">
          <h4>Refrigerate Promptly</h4>
          <p>Chill leftovers within 2 hours of cooking and eat them within 3 to 4 days.</p>
        </div>
      </div>

      <div class="safety-card">
        <div class="safety-img-box">
          <img src="https://i.postimg.cc/05T0fNj5/Seek-Medical-Help.jpg" alt="Medical Help">
        </div>
        <div class="safety-content">
          <h4>Seek Medical Help</h4>
          <p>Get medical care right away if someone develops severe vomiting, diarrhea, high fever, or dehydration after eating.</p>
        </div>
      </div>

  </div>`
};

PAGES["used-cooking-oil-dos-donts"] = { 
  group:"Stay Safe", 
  html:`<h1>Used Cooking Oil — Do's &amp; Don'ts</h1>
  <p class="lead">Proper oil care protects your plumbing and helps stretch your grocery budget:</p>
  
  <div class="oil-layout">
    <div class="oil-column">
      <h2>Do's</h2>
      <div class="oil-cards-list">
        <div class="oil-card">
          <div class="oil-img-area oil-img-1"></div>
          <div class="oil-text-box">
            <h4>Cool completely first:</h4>
            <p>Wait until oil reaches room temperature before pouring or storing it.</p>
          </div>
        </div>
        <div class="oil-card">
          <div class="oil-img-area oil-img-2"></div>
          <div class="oil-text-box">
            <h4>Strain and reuse clean oil:</h4>
            <p>Oil used for light frying (like potatoes, tofu, or lumpia) can be strained through a fine-mesh sieve or coffee filter into a clean glass jar and reused 2 to 3 times.</p>
          </div>
        </div>
        <div class="oil-card">
          <div class="oil-img-area oil-img-3"></div>
          <div class="oil-text-box">
            <h4>Dispose in a sealed container:</h4>
            <p>Pour dark, spent oil into a disposable bottle or sealed bag before throwing it in the regular trash.</p>
          </div>
        </div>
      </div>
    </div>

    <div class="oil-column">
      <h2>Don'ts</h2>
      <div class="oil-cards-list">
        <div class="oil-card dont">
          <div class="oil-img-area oil-img-4"></div>
          <div class="oil-text-box">
            <h4>Never pour oil down the sink or drain:</h4>
            <p>Oil cools and hardens inside pipes, causing severe plumbing clogs.</p>
          </div>
        </div>
        <div class="oil-card dont">
          <div class="oil-img-area oil-img-5"></div>
          <div class="oil-text-box">
            <h4>Do not reuse burned or strong-smelling oil:</h4>
            <p>Throw away oil if it has reached its smoke point, turned dark brown, smells rancid, or was used to fry fish or heavily breaded food.</p>
          </div>
        </div>
        <div class="oil-card dont">
          <div class="oil-img-area oil-img-6"></div>
          <div class="oil-text-box">
            <h4>Never mix fresh oil with used oil:</h4>
            <p>Adding new oil to old oil breaks down the fresh oil faster and ruins the flavor of your food.</p>
          </div>
        </div>
      </div>
    </div>
  </div>`
};

PAGES["community-events"] = { 
  group:"More", 
  html:`<h1>Community & Events</h1>
  <p class="lead">Stay updated on KLV community challenges, see what other students are cooking, and find answers to common questions.</p>

  <div class="community-grid-layout">
    
    <div class="faq-box">
      <h2>Frequently Asked Questions (FAQ)</h2>
      
      <div class="acc">
        <button class="acc-btn">Are your recipes suitable for a student budget?</button>
        <div class="acc-body">Yes. We prioritize low-cost ingredients so you can cook nutritious meals without overspending.</div>
      </div>
      <div class="acc">
        <button class="acc-btn">What are the best ways to cut down on food costs?</button>
        <div class="acc-body">Take inventory of your pantry before shopping, stick to a grocery list, buy local seasonal produce, and plan meals ahead to minimize food waste.</div>
      </div>
      <div class="acc">
        <button class="acc-btn">Can you eat healthy without overspending?</button>
        <div class="acc-body">Absolutely. Budget-friendly staples like eggs, legumes, rice, and fresh vegetables offer high nutritional value at a low cost.</div>
      </div>
      <div class="acc">
        <button class="acc-btn">Do I need specialized kitchen equipment?</button>
        <div class="acc-body">Not at all. Essential cookware—a basic skillet or pan, a chef's knife, a cutting board, and a stove—is all you need. Many of our recipes are one-pot meals.</div>
      </div>
      <div class="acc">
        <button class="acc-btn">What if I'm missing a specific ingredient?</button>
        <div class="acc-body">Use a simple substitution. You can easily swap out vegetables, proteins, or seasonings with whatever you have in your fridge.</div>
      </div>
      <div class="acc">
        <button class="acc-btn">What is the average prep and cook time?</button>
        <div class="acc-body">Most recipes take between 15 and 30 minutes from prep to table.</div>
      </div>
      <div class="acc">
        <button class="acc-btn">Are these recipes suitable for absolute beginners?</button>
        <div class="acc-body">Yes. We avoid complex culinary jargon and break every technique down into clear, manageable steps.</div>
      </div>
      <div class="acc">
        <button class="acc-btn">Can these recipes be scaled for single portions?</button>
        <div class="acc-body">Yes. Ingredient quantities are easy to divide or multiply so you can cook exact servings without generating extra leftovers.</div>
      </div>
      <div class="acc">
        <button class="acc-btn">Do you feature Filipino cuisine?</button>
        <div class="acc-body">Yes—we share simple, low-cost versions of classic Filipino comfort foods and everyday meals.</div>
      </div>
      <div class="acc">
        <button class="acc-btn">Can I submit recipe requests?</button>
        <div class="acc-body">Definitely. Leave a comment or send us a message with the dishes you'd like to see covered.</div>
      </div>
      <div class="acc">
        <button class="acc-btn">How can I reach out with questions or feedback?</button>
        <div class="acc-body">You can comment directly on our video posts or send us a message on social media.</div>
      </div>
      <div class="acc">
        <button class="acc-btn">What should I do if a dish turns out poorly?</button>
        <div class="acc-body">Kitchen mistakes happen to every cook. Identify where the process went off-track—like heat control or seasoning—adjust next time, and keep practicing.</div>
      </div>
      <div class="acc">
        <button class="acc-btn">How can I build confidence in the kitchen?</button>
        <div class="acc-body">Start with short, low-ingredient recipes. Culinary skill builds through repetition and familiarity with basic techniques.</div>
      </div>
      <div class="acc">
        <button class="acc-btn">What is the best way to approach a recipe for the first time?</button>
        <div class="acc-body">Choose an entry-level recipe, read the instructions completely, prep all your ingredients beforehand (mise en place), and follow the steps systematically.</div>
      </div>
    </div>

    <div class="events-box">
      <h2>Events</h2>
      <p>Stay updated on KLV community challenges, live Q&A cooking sessions, and seasonal budget meal series. Check the <strong>Upcoming Events</strong> section on our Home page for schedules and details on how to join.</p>
      
      <div class="card expand-card" style="margin-top: 20px;"><strong>Live Budget Cook-Along &amp; Q&amp;A</strong><div class="more">Every last Saturday of the month at 5:00 PM.</div></div>
      <div class="card expand-card"><strong>7-Day Student Meal Prep Challenge</strong><div class="more">Build a steady cooking routine by prepping a week of meals.</div></div>
    </div>

    <div class="gallery-box">
      <h2>Cooked by You</h2>
      <p>Real dishes from real student kitchens. Browse wallet-friendly meal preps, recipe recreations, and dorm kitchen setups shared by fellow KLV cooks—tag <strong>@KitchenLifeVibes</strong> or use <strong>#KLVChannel</strong> to share yours!</p>
      
      <div class="gallery-img-box" style="height: 180px; margin-top: 20px;">
        <img src="https://i.postimg.cc/852XMrPg/collage.jpg" alt="Community Gallery">
      </div>
    </div>

  </div>`
};

function slug(s) { return s.toLowerCase().replace(/[’']/g,"").replace(/→/g,"to").replace(/[^a-z0-9]+/g,"-").replace(/^-|-$/g,""); }
var sidebar = document.getElementById("sidebar"), nav = document.getElementById("nav"), overlay = document.getElementById("overlay"), menuBtn = document.getElementById("menuBtn"), content = document.getElementById("content"), modal = document.getElementById("modal"), modalBody = document.getElementById("modalBody"), modalClose = document.getElementById("modalClose"), toTopBtn = document.getElementById("toTop");
var canHover = window.matchMedia("(hover: hover) and (pointer: fine) and (min-width: 861px)"), groupEls = [];

function openGroup(div) { groupEls.forEach(function (g) { g.classList.toggle("open", g === div); g.firstChild.setAttribute("aria-expanded", g === div); }); }
function closeAll() { openGroup(null); }
function openMenu() { sidebar.classList.add("open"); overlay.classList.add("show"); document.body.classList.add("lock"); menuBtn.setAttribute("aria-expanded", "true"); menuBtn.textContent = "Close"; }
function closeMenu() { sidebar.classList.remove("open"); overlay.classList.remove("show"); document.body.classList.remove("lock"); menuBtn.setAttribute("aria-expanded", "false"); menuBtn.textContent = "Menu"; }

menuBtn.addEventListener("click", function () { sidebar.classList.contains("open") ? closeMenu() : openMenu(); });
overlay.addEventListener("click", closeMenu);
window.addEventListener("resize", function () { if (window.innerWidth > 860) closeMenu(); });

function setActive(el, groupBtn) { sidebar.querySelectorAll(".active").forEach(function (a) { a.classList.remove("active"); }); el.classList.add("active"); if (groupBtn) groupBtn.classList.add("active"); closeMenu(); }

function showPage(key) {
  var page = PAGES[key];
  if (!page) { content.innerHTML = '<div class="page"><h1>Page not found</h1></div>'; return; }
  var crumbs = '<div class="crumbs"><a href="#home">Home</a> &rsaquo; ' + (page.group !== 'Home' ? '<a href="#">' + page.group + '</a> &rsaquo; ' : '') + '</div>';
  content.innerHTML = '<div class="page">' + crumbs + page.html + '</div>';
  sidebar.querySelectorAll(".sub a").forEach(function(link) {
    if (slug(link.textContent) === key) { setActive(link, link.closest(".group").querySelector(".group-btn")); openGroup(link.closest(".group")); }
  });
  window.scrollTo({top:0, behavior:"smooth"}); content.focus(); initPageWidgets(); observeReveals();
}

groups.forEach(function (g) {
  var div = document.createElement("div"); div.className = "group";
  var btn = document.createElement("button"); btn.className = "group-btn"; btn.textContent = g.title; btn.setAttribute("aria-expanded", "false");
  btn.addEventListener("click", function () { if (canHover.matches || !div.classList.contains("open")) openGroup(div); else closeAll(); });
  div.addEventListener("mouseenter", function () { if (canHover.matches) openGroup(div); });
  var ul = document.createElement("ul"); ul.className = "sub";
  g.items.forEach(function (title) {
    var li = document.createElement("li"); var a = document.createElement("a"); a.href = "#" + slug(title); a.textContent = title;
    a.addEventListener("click", function (e) { e.preventDefault(); window.location.hash = slug(title); });
    li.appendChild(a); ul.appendChild(li);
  });
  div.appendChild(btn); div.appendChild(ul); nav.appendChild(div); groupEls.push(div);
});

nav.addEventListener("mouseleave", function () { if (canHover.matches) closeAll(); });

function openModal(html) { modalBody.innerHTML = html; modal.hidden = false; document.body.classList.add("lock"); modalClose.focus(); }
function closeModal() { modal.hidden = true; document.body.classList.remove("lock"); }
modalClose.addEventListener("click", closeModal);
modal.addEventListener("click", function(e) { if (e.target === modal) closeModal(); });

document.getElementById("connectBtn").addEventListener("click", function () {
  openModal('<h2>Connect With Us</h2><ul><li><a href="mailto:kitchenlifevibes@gmail.com">📧 Email Us</a></li><li><a href="https://youtube.com/@KitchenLifeVibes" target="_blank">▶️ YouTube</a></li><li><a href="https://tiktok.com/@KitchenLifeVibes" target="_blank">🎵 TikTok</a></li><li><a href="https://instagram.com/KitchenLifeVibes" target="_blank">📸 Instagram</a></li><li><a href="https://facebook.com/@KitchenLifeVibes" target="_blank">📘 Facebook</a></li></ul>');
  closeMenu();
});

function initPageWidgets() {
  content.querySelectorAll("[data-tabs]").forEach(function(tabsWrap) {
    var btns = tabsWrap.querySelectorAll("button");
    btns.forEach(function(btn) {
      btn.addEventListener("click", function() {
        btns.forEach(function(b) { b.classList.remove("active"); }); btn.classList.add("active");
        var targetId = btn.getAttribute("data-tab"); var parent = tabsWrap.parentElement;
        parent.querySelectorAll("[data-panel]").forEach(function(p) { p.hidden = p.getAttribute("data-panel") !== targetId; });
      });
    });
  });

    content.querySelectorAll(".gallery-list").forEach(function(list) {
    var items = list.querySelectorAll(".gallery-item");
    var parentId = list.getAttribute("data-gallery"); 
    var titleEl = document.getElementById(parentId + "-title");
    var imgBox = document.getElementById(parentId + "-img");
    
    items.forEach(function(item) {
      item.addEventListener("click", function() {
        // Highlight the clicked item
        items.forEach(function(i) { i.classList.remove("active"); });
        item.classList.add("active");
        
        // Change the Title
        var newTitle = item.getAttribute("data-title");
        titleEl.textContent = newTitle;
        
        // Change the Image based on the data-img attribute
        var imgLink = item.getAttribute("data-img");
        if (imgLink && imgLink !== "LINK_1_HERE") { 
          imgBox.innerHTML = '<img src="' + imgLink + '" style="width:100%; height:100%; object-fit:cover; border-radius:16px;">';
        } else {
          imgBox.innerHTML = '<span style="color:var(--red); font-weight:700;">(ADD PIC HERE RIRI)</span>';
        }
      });
    });
    
    // Automatically click the first item so it shows an image right away
    if(items.length > 0) { items[0].click(); }
  });

  content.querySelectorAll(".meal-box").forEach(function(box) {
    box.addEventListener("click", function() {
      var parent = box.parentElement;
      parent.querySelectorAll(".meal-box").forEach(function(b) { b.classList.remove("active"); });
      box.classList.add("active");
    });
  });

  content.querySelectorAll(".acc-btn").forEach(function(btn) {
    btn.addEventListener("click", function() {
      var currentAcc = btn.parentElement, isOpen = currentAcc.classList.contains("open"), parent = currentAcc.parentElement;
      parent.querySelectorAll(".acc").forEach(function(acc) { acc.classList.remove("open"); }); if (!isOpen) currentAcc.classList.add("open");
    });
  });
  content.querySelectorAll(".expand-card, .ingredient-card").forEach(function(card) { card.addEventListener("click", function() { card.classList.toggle("open"); }); });
  content.querySelectorAll(".check-item").forEach(function(item) { item.addEventListener("click", function() { item.classList.toggle("done"); }); });
  content.querySelectorAll(".hilite").forEach(function(item) { item.addEventListener("click", function() { item.classList.toggle("on"); }); });

  if (document.getElementById("wordListRight")) {
    var listRight = document.getElementById("wordListRight");
    var search = document.getElementById("wordSearch"), azWrap = document.getElementById("azFilter");
    
    var WORDS = [["Bake","To cook foods like bread, pastries, and casseroles using dry heat in an oven."],["Boil","To cook food in bubbling water at 100°C (212°F)."],["Chop","To cut food into small, bite-sized pieces."],["Drain","To remove water or liquid from food using a colander or strainer."],["Fry","To cook food in hot oil or fat."],["Grill","To cook food over direct heat on a grate or grill pan."],["Knead","To press, fold, and stretch dough with your hands."],["Marinate","To soak meat, tofu, or vegetables in a seasoned liquid to add flavor and tenderness."],["Measure","To find the exact amount of an ingredient using cups, spoons, or a scale."],["Mix","To combine two or more ingredients together evenly."],["Peel","To remove the outer skin or rind of fruits and vegetables."],["Pour","To transfer liquid smoothly from one container into another."],["Roast","To cook meats and vegetables using high dry heat in an oven until browned and tender."],["Sauté","To cook food quickly in a small amount of hot oil while stirring often."],["Slice","To cut food into thin, flat, even pieces."],["Steam","To cook food gently using the hot vapor from boiling water."],["Stir","To move ingredients around in a pan or bowl using a spoon or spatula."],["Whisk","To beat ingredients quickly with a wire whisk or fork to blend them or add air."]];
    
    var groupedWords = {};
    WORDS.forEach(function(w) {
      var letter = w[0][0].toUpperCase();
      if(!groupedWords[letter]) groupedWords[letter] = [];
      groupedWords[letter].push(w);
    });
    var letters = Object.keys(groupedWords).sort();

    function renderAllWords() {
      var html = "";
      letters.forEach(function(letter) {
        html += '<div class="kw-feed-group" id="letter-' + letter + '">';
        html += '<div class="kw-feed-left"><div class="kw-feed-letter">' + letter + '</div></div>';
        html += '<div class="kw-feed-right">';
        groupedWords[letter].forEach(function(w) {
          html += '<div class="kw-definition"><h4>' + w[0] + '</h4><p>' + w[1] + '</p></div>';
        });
        html += '</div></div>';
      });
      listRight.innerHTML = html;
    }

    letters.forEach(function(L) {
      var b = document.createElement("button"); b.textContent = L;
      b.addEventListener("click", function() {
        azWrap.querySelectorAll("button").forEach(function(x) { x.classList.remove("active"); });
        b.classList.add("active");
        var el = document.getElementById("letter-" + L);
        if (el) {
          window.scrollTo({ top: el.offsetTop - 100, behavior: "smooth" });
        }
      });
      azWrap.appendChild(b);
    });
    
    search.addEventListener("input", function() {
      var term = search.value.toLowerCase();
      if (term.length > 0) {
        var html = '<div class="kw-feed-group"><div class="kw-feed-right" style="grid-column: span 2;">';
        var count = 0;
        WORDS.forEach(function(w) {
          if (w[0].toLowerCase().includes(term) || w[1].toLowerCase().includes(term)) {
            html += '<div class="kw-definition"><h4>' + w[0] + '</h4><p>' + w[1] + '</p></div>';
            count++;
          }
        });
        if (count === 0) html += '<div class="kw-definition"><p style="color:#aaa;font-style:italic;">No matching words found.</p></div>';
        html += '</div></div>';
        listRight.innerHTML = html;
        azWrap.querySelectorAll("button").forEach(function(x) { x.classList.remove("active"); });
      } else {
        renderAllWords();
      }
    });

    renderAllWords();
  }
}

// ==========================================
// KITCHEN QUIZ LOGIC & QUESTIONS
// ==========================================
window.klvQuizData = {
  1: [
    { question: "What does it mean to chop food?", options: ["A) Cut into small pieces", "B) Cook in boiling water", "C) Mix quickly together", "D) Cut into very thin slices"], correct: 0, explanation: "Chopping means using a sharp knife to cut food into small, manageable, and even pieces." },
    { question: "What does it mean to drain food?", options: ["A) Cut into small squares", "B) Pour off any extra liquid", "C) Leave it soaking in water", "D) Cook slowly over low heat"], correct: 1, explanation: "Draining means pouring away excess water, oil, or broth from food using a colander or strainer." },
    { question: "What does it mean to sauté food?", options: ["A) Cook it covered in lots of oil", "B) Cook it quickly in a little hot oil while stirring", "C) Cook it above boiling water", "D) Cook it slowly in water"], correct: 1, explanation: "Sautéing involves cooking ingredients quickly over medium-high heat in a small amount of oil while stirring frequently." },
    { question: "Where should raw meat go in the fridge?", options: ["A) Top shelf where you can see it", "B) Middle shelf", "C) Bottom shelf — so juices can't drip onto other food", "D) In the door compartment"], correct: 2, explanation: "Always store raw meat on the lowest shelf so raw juices containing bacteria cannot drip onto other foods." },
    { question: "How soon should leftovers go into the fridge?", options: ["A) After about 4 to 5 hours", "B) Within 2 hours — sooner if it's very warm in the room", "C) The next morning", "D) Whenever you remember to do it"], correct: 1, explanation: "Refrigerate perishable food within 2 hours because bacteria reproduce rapidly between 4°C and 60°C." },
    { question: "What is cross-contamination?", options: ["A) Mixing sweet and savory ingredients", "B) The transfer of harmful bacteria from one surface or food to another", "C) Cooking two meals in the same oven", "D) Overcooking food until it burns"], correct: 1, explanation: "Cross-contamination occurs when germs spread from raw foods or dirty items onto clean food." },
    { question: "What should you do if oil in a pan catches fire?", options: ["A) Pour water over it", "B) Slide a lid on top and turn off the heat", "C) Blow on it gently", "D) Carry the pan outside"], correct: 1, explanation: "Smother oil fires with a metal lid and turn off the heat. NEVER use water on grease fires!" }
  ],
  2: [
    { question: "What is the proper knife grip?", options: ["A) Holding the handle like a hammer", "B) The pinch grip (thumb and index finger on the blade)", "C) Holding the very tip of the blade", "D) Gripping the spine of the knife"], correct: 1, explanation: "The pinch grip gives you the most control and precision while cutting." },
    { question: "What does 'julienne' mean in cutting?", options: ["A) Cutting into tiny cubes", "B) Cutting into matchsticks", "C) Cutting into large chunks", "D) Slicing very thinly"], correct: 1, explanation: "Julienne is a culinary knife cut in which the food is cut into long, thin strips, resembling matchsticks." },
    { question: "Why do we use a 'claw' grip with our non-cutting hand?", options: ["A) To hold the food tighter", "B) To protect fingertips from the knife blade", "C) To cut faster", "D) To keep the knife sharp"], correct: 1, explanation: "The claw grip tucks your fingertips under your knuckles so the knife blade can rest safely against your knuckles." },
    { question: "What is 'mise en place'?", options: ["A) A French dessert", "B) A type of sauce", "C) Everything in its place (prep all ingredients before cooking)", "D) Cooking food slowly"], correct: 2, explanation: "Mise en place is a French culinary phrase meaning 'everything in its place.' It means preparing and organizing all ingredients before you start cooking." },
    { question: "How should you safely pass a knife to someone?", options: ["A) Hand them the handle first", "B) Hand them the blade first", "C) Toss it gently to them", "D) Leave it on the counter for them to pick up"], correct: 0, explanation: "Always pass a knife by placing it down on a surface with the handle facing the other person." },
    { question: "What is the purpose of blanching?", options: ["A) To cook food partially in boiling water then shock it in ice water", "B) To fry food in deep oil", "C) To bake at a high temperature", "D) To smoke food over wood"], correct: 0, explanation: "Blanching involves briefly boiling food and then plunging it into ice water to stop the cooking process." }
  ],
  3: [
    { question: "What are the five French 'Mother Sauces'?", options: ["A) Ketchup, Mayo, Mustard, BBQ, Ranch", "B) Bechamel, Veloute, Espagnole, Sauce Tomat, Hollandaise", "C) Pesto, Alfredo, Marinara, Carbonara, Bolognaise", "D) Soy, Oyster, Hoisin, Fish, Teriyaki"], correct: 1, explanation: "The five mother sauces are foundational in French cuisine: Bechamel, Veloute, Espagnole, Sauce Tomat, and Hollandaise." },
    { question: "What is an emulsion in cooking?", options: ["A) A mixture of oil and water that has been forced together", "B) A type of soup", "C) Burning food slightly", "D) A method of fermenting"], correct: 0, explanation: "An emulsion is a mixture of two liquids that normally don't mix (like oil and water). Mayonnaise is a classic emulsion." },
    { question: "What is the Maillard reaction?", options: ["A) The reaction of sugar melting", "B) The chemical reaction between amino acids and reducing sugars that gives browned food its distinct flavor", "C) The process of freezing food", "D) The reaction of acid on metal"], correct: 1, explanation: "The Maillard reaction is a chemical reaction between amino acids and reducing sugars that gives browned food its delicious, savory flavor (like searing a steak)." },
    { question: "What is the Temperature Danger Zone?", options: ["A) 0°C to 10°C", "B) 4°C to 60°C (40°F to 140°F)", "C) 100°C to 200°C", "D) -18°C to 0°C"], correct: 1, explanation: "Bacteria grow most rapidly in the range of temperatures between 4°C and 60°C (40°F and 140°F)." },
    { question: "What is the difference between a stock and a broth?", options: ["A) There is no difference", "B) Stock is made mostly from bones, broth is made mostly from meat", "C) Stock is clear, broth is cloudy", "D) Broth is only used for soup"], correct: 1, explanation: "Stock is typically made from bones and simmered for a long time to extract gelatin, giving it body. Broth is made from meat and is lighter." }
  ]
};

let klvCurrentLevel = 1;
let klvCurrentIndex = 0;
let klvScore = 0;
let klvQuestions = [];

window.klvStartQuiz = function(level) {
  klvCurrentLevel = level;
  klvCurrentIndex = 0;
  klvScore = 0;
  
  klvQuestions = [...window.klvQuizData[level]].sort(() => Math.random() - 0.5);
  
  document.getElementById('qLevelMenu').style.display = 'none';
  document.getElementById('qQuizArea').style.display = 'block';
  document.getElementById('qScoreCard').style.display = 'none';
  
  document.getElementById('qScoreTracker').innerText = 'Score: 0';
  window.klvLoadQuestion();
};

window.klvLoadQuestion = function() {
  var qData = klvQuestions[klvCurrentIndex];
  
  document.getElementById('qProgressText').innerText = 'Question ' + (klvCurrentIndex + 1) + ' of ' + klvQuestions.length;
  document.getElementById('qProgressBar').style.width = ((klvCurrentIndex) / klvQuestions.length * 100) + '%';
  
  document.getElementById('qQuestionText').innerText = qData.question;
  
  var optionsContainer = document.getElementById('qOptionsContainer');
  optionsContainer.innerHTML = '';
  
  qData.options.forEach(function(optionText, index) {
    var btn = document.createElement('button');
    btn.type = 'button';
    btn.className = 'klv-option';
    btn.innerText = optionText;
    btn.onclick = function() { window.klvCheckAnswer(index, btn); };
    optionsContainer.appendChild(btn);
  });
  
  document.getElementById('qFeedbackBox').style.display = 'none';
  document.getElementById('qNextBtn').style.display = 'none';
};

window.klvCheckAnswer = function(selectedIndex, btnElement) {
  var qData = klvQuestions[klvCurrentIndex];
  var allOptions = document.querySelectorAll('#qOptionsContainer .klv-option');
  
  allOptions.forEach(function(btn) {
    btn.classList.add('disabled');
    btn.onclick = null;
  });

  if (selectedIndex === qData.correct) {
    btnElement.classList.add('correct');
    klvScore++;
    document.getElementById('qScoreTracker').innerText = 'Score: ' + klvScore;
    document.getElementById('qFeedbackTitle').innerHTML = '<span style="color:#16a34a;">✅ Correct!</span>';
  } else {
    btnElement.classList.add('incorrect');
    allOptions[qData.correct].classList.add('correct');
    document.getElementById('qFeedbackTitle').innerHTML = '<span style="color:#dc2626;">❌ Incorrect</span>';
  }

  document.getElementById('qExplanationText').innerText = qData.explanation;
  document.getElementById('qFeedbackBox').style.display = 'block';
  
  var nextBtn = document.getElementById('qNextBtn');
  nextBtn.style.display = 'block';
  if (klvCurrentIndex === klvQuestions.length - 1) {
    nextBtn.innerText = 'Finish Quiz 🏁';
  } else {
    nextBtn.innerText = 'Next Question ❯';
  }
};

window.klvNextQuestion = function() {
  klvCurrentIndex++;
  if (klvCurrentIndex < klvQuestions.length) {
    window.klvLoadQuestion();
  } else {
    window.klvShowScoreCard();
  }
};

window.klvShowScoreCard = function() {
  document.getElementById('qQuizArea').style.display = 'none';
  document.getElementById('qScoreCard').style.display = 'block';
  
  var percentage = Math.round((klvScore / klvQuestions.length) * 100);
  
  document.getElementById('qFinalScoreText').innerText = klvScore + ' / ' + klvQuestions.length;
  document.getElementById('qPercentageText').innerText = '(' + percentage + '%)';
  
  var badge = document.getElementById('qPerformanceBadge');
  if (percentage === 100) badge.innerText = "Culinary Master! 🏆";
  else if (percentage >= 80) badge.innerText = "Great Job! 👨‍🍳";
  else if (percentage >= 50) badge.innerText = "Good Effort! 👍";
  else badge.innerText = "Keep Practicing! 📚";
};

window.klvReturnToMenu = function() {
  document.getElementById('qQuizArea').style.display = 'none';
  document.getElementById('qScoreCard').style.display = 'none';
  document.getElementById('qLevelMenu').style.display = 'block';
};

window.klvRestartQuiz = function() {
  window.klvStartQuiz(klvCurrentLevel);
};

// ==========================================
// KLV MEAL GENERATOR LOGIC
// ==========================================
window.klvCurrentPortion = 2;

const klvMealDB = [
  { name: "Ginisang Munggo", english: "Sautéed Mung Beans", type: "lunch", time: "40 mins", budget: "₱50-₱80", desc: "A hearty and healthy Filipino stew made with mung beans, garlic, onions, and malunggay leaves.", ingredients: ["1 cup mung beans", "3 cloves garlic", "1 onion", "2 tomatoes", "1 cup malunggay leaves", "2 tbsp cooking oil", "Salt to taste"], steps: "1. Boil mung beans until soft. 2. Sauté garlic, onion, and tomatoes. 3. Add the boiled beans and some water. 4. Season with salt. 5. Add malunggay leaves and simmer for 3 minutes." },
  { name: "Tortang Talong", english: "Eggplant Omelet", type: "breakfast", time: "20 mins", budget: "₱40-₱60", desc: "A classic Filipino breakfast made by grilling eggplants, dipping them in beaten eggs, and pan-frying.", ingredients: ["2 eggplants", "2 eggs", "1 tsp salt", "2 tbsp cooking oil"], steps: "1. Grill eggplants until skin is charred. 2. Peel the skin and flatten the flesh. 3. Beat eggs with salt. 4. Dip eggplants in egg mixture. 5. Fry until golden brown." },
  { name: "Adobong Kangkong", english: "Water Spinach Adobo", type: "dinner", time: "15 mins", budget: "₱30-₱50", desc: "A quick and savory vegetable dish cooked in soy sauce, vinegar, and garlic.", ingredients: ["1 bunch kangkong", "3 cloves garlic", "1/4 cup soy sauce", "2 tbsp vinegar", "1 tbsp oil"], steps: "1. Sauté garlic in oil. 2. Add kangkong stems and stir-fry. 3. Add soy sauce and vinegar. 4. Add leaves and cook until wilted." },
  { name: "Turon", english: "Banana Spring Rolls", type: "snacks", time: "25 mins", budget: "₱50-₱70", desc: "Sweet and crispy snack made with saba bananas wrapped in spring roll wrappers and fried with brown sugar.", ingredients: ["4 saba bananas", "8 lumpia wrappers", "1/2 cup brown sugar", "Cooking oil for frying"], steps: "1. Roll bananas in sugar. 2. Wrap in lumpia wrappers. 3. Fry in hot oil until golden and caramelized." },
  { name: "Pancit Canton", english: "Stir-fried Noodles", type: "lunch", time: "30 mins", budget: "₱70-₱100", desc: "A popular Filipino noodle dish with mixed vegetables and a savory sauce.", ingredients: ["1 pack pancit canton noodles", "1 carrot (julienned)", "1/4 cabbage (shredded)", "2 tbsp soy sauce", "1 cup water", "Garlic and onion"], steps: "1. Sauté garlic and onion. 2. Add vegetables and stir-fry. 3. Add water and soy sauce, bring to boil. 4. Add noodles and cook until liquid is absorbed." }
];

window.setMealPortion = function(persons, btn) {
  window.klvCurrentPortion = persons;
  document.querySelectorAll('.portion-btn').forEach(function(b) { b.classList.remove('active'); });
  btn.classList.add('active');
};

window.generateKLVMeal = function() {
  var userName = document.getElementById('mealUserName').value.trim();
  if (!userName) {
    alert("Please enter your User Profile Name before generating a meal.");
    return;
  }

  var selectedTypes = [];
  document.querySelectorAll('.meal-type:checked').forEach(function(cb) {
    selectedTypes.push(cb.value);
  });

  if (selectedTypes.length === 0) {
    alert("Please select at least one meal type (Breakfast, Lunch, etc.)");
    return;
  }

  var filteredMeals = klvMealDB.filter(function(meal) {
    return selectedTypes.includes(meal.type);
  });

  if (filteredMeals.length === 0) {
    alert("No meals found for that selection. Try adding more meal types.");
    return;
  }

  var randomMeal = filteredMeals[Math.floor(Math.random() * filteredMeals.length)];

  document.getElementById('resMealName').innerText = randomMeal.name;
  document.getElementById('resMealEnglish').innerText = randomMeal.english;
  document.getElementById('resMealTime').innerText = "⏱ " + randomMeal.time;
  document.getElementById('resMealBudget').innerText = "₱ " + randomMeal.budget;
  document.getElementById('resMealPortion').innerText = "For " + window.klvCurrentPortion + " Persons";
  document.getElementById('resMealDesc').innerText = randomMeal.desc;
  document.getElementById('resMealSteps').innerText = randomMeal.steps;

  var ingList = document.getElementById('resMealIngredients');
  ingList.innerHTML = '';
  randomMeal.ingredients.forEach(function(ing) {
    var li = document.createElement('li');
    li.innerText = "• " + ing;
    ingList.appendChild(li);
  });

  document.getElementById('mealResultCard').style.display = 'block';
  document.getElementById('mealResultCard').scrollIntoView({ behavior: 'smooth', block: 'start' });
};

function showPage(key) {
  var page = PAGES[key];
  if (!page) { content.innerHTML = '<div class="page"><h1>Page not found</h1></div>'; return; }
  var crumbs = '<div class="crumbs"><a href="#home">Home</a> &rsaquo; ' + (page.group !== 'Home' ? '<a href="#">' + page.group + '</a> &rsaquo; ' : '') + '</div>';
  content.innerHTML = '<div class="page">' + crumbs + page.html + '</div>';
  sidebar.querySelectorAll(".sub a").forEach(function(link) {
    if (slug(link.textContent) === key) { setActive(link, link.closest(".group").querySelector(".group-btn")); openGroup(link.closest(".group")); }
  });
  window.scrollTo({top:0, behavior:"smooth"}); content.focus(); initPageWidgets(); observeReveals();
  
  // THIS IS THE NEW LINE YOU NEED
  if(key === 'my-favorites') window.renderFavorites(); 
}

var observer = new IntersectionObserver(function(entries) { entries.forEach(function(e) { if (e.isIntersecting) { e.target.classList.add("in"); observer.unobserve(e.target); } }); }, { threshold: 0.1 });
function observeReveals() { content.querySelectorAll(".card, .acc").forEach(function(el) { el.classList.add("reveal"); observer.observe(el); }); }

window.addEventListener("scroll", function() { toTopBtn.classList.toggle("show", window.scrollY > 300); });
toTopBtn.addEventListener("click", function() { window.scrollTo({top:0, behavior:"smooth"}); });

function handleRoute() { var hash = window.location.hash.replace("#", ""); if (!hash) hash = "home"; showPage(hash); }
window.addEventListener("hashchange", handleRoute);
handleRoute(); 

// ==========================================
// SAVE TO FAVORITES LOGIC & PAGE
// ==========================================

// Make sure we have an empty array in localStorage if it doesn't exist
if (!localStorage.getItem('klvFavorites')) {
  localStorage.setItem('klvFavorites', JSON.stringify([]));
}

// Function to save the current meal
window.saveMealToFavorites = function() {
  var mealName = document.getElementById('resMealName').innerText;
  if(mealName === "Meal Name") {
    alert("Please generate a meal first!");
    return;
  }

  var meal = {
    name: mealName,
    english: document.getElementById('resMealEnglish').innerText,
    time: document.getElementById('resMealTime').innerText,
    budget: document.getElementById('resMealBudget').innerText,
    portion: document.getElementById('resMealPortion').innerText,
    desc: document.getElementById('resMealDesc').innerText,
    steps: document.getElementById('resMealSteps').innerText,
    ingredients: document.getElementById('resMealIngredients').innerText
  };

  var favs = JSON.parse(localStorage.getItem('klvFavorites'));
  favs.push(meal);
  localStorage.setItem('klvFavorites', JSON.stringify(favs));
  
  window.showKLVToast(mealName + " added to Favorites! ⭐");
};

// The New Favorites Page
PAGES["my-favorites"] = {
  group: "Home",
  html: `
  <h1>My Favorite Meals</h1>
  <p class="lead">Your saved recipes are stored safely in your browser.</p>
  <div id="favoritesContainer" style="display:flex; flex-direction:column; gap:20px; max-width: 800px;">
    <!-- Meals will be injected here by JavaScript -->
  </div>
  <button onclick="window.clearAllFavorites()" style="margin-top:30px; background:var(--line); color:var(--deep); padding:12px 24px; border-radius:99px; font-weight:bold; cursor:pointer; border:none;">Clear All Favorites</button>
  `
};

// Function to render the favorites page when clicked
window.renderFavorites = function() {
  var container = document.getElementById('favoritesContainer');
  if (!container) return;
  
  var favs = JSON.parse(localStorage.getItem('klvFavorites'));
  container.innerHTML = '';

  if (favs.length === 0) {
    container.innerHTML = '<div class="card" style="text-align:center; padding:40px;">You have no favorite meals yet. Go to <b>KLV: Choose My Meal</b> to generate and save some!</div>';
    return;
  }

  favs.forEach(function(meal, index) {
    var card = document.createElement('div');
    card.className = 'card';
    card.style.padding = '24px';
    
    var ingredientsHTML = meal.ingredients.split('\n').map(function(ing) {
      if(ing.trim() !== '') return '<li>' + ing + '</li>';
      return '';
    }).join('');

    card.innerHTML = `
      <h2 style="color:var(--red); font-family:'Bricolage Grotesque', serif; font-size:1.8rem;">${meal.name}</h2>
      <p style="color:#666; font-style:italic; margin-bottom:12px;">${meal.english}</p>
      
      <div style="display:flex; gap:10px; flex-wrap:wrap; margin-bottom:16px;">
        <span class="result-badge time">${meal.time}</span>
        <span class="result-badge budget">${meal.budget}</span>
        <span class="result-badge">${meal.portion}</span>
      </div>

      <div style="background:var(--blush); padding:16px; border-radius:12px; font-size:0.95rem; margin-bottom:16px; border-left:4px solid var(--red);">${meal.desc}</div>
      
      <h4 style="color:var(--deep); margin-bottom:8px;">Ingredients:</h4>
      <ul style="margin-bottom:16px; padding-left:20px; font-size:0.95rem;">${ingredientsHTML}</ul>
      
      <h4 style="color:var(--deep); margin-bottom:8px;">Instructions:</h4>
      <p style="font-size:0.95rem; line-height:1.6; color:#444;">${meal.steps}</p>
      
      <button onclick="window.deleteFavorite(${index})" style="margin-top:16px; background:#fee2e2; color:#dc2626; padding:8px 16px; border-radius:8px; font-weight:bold; cursor:pointer; border:none;">Remove from Favorites</button>
    `;
    container.appendChild(card);
  });
};

// Delete a single favorite
window.deleteFavorite = function(index) {
  var favs = JSON.parse(localStorage.getItem('klvFavorites'));
  favs.splice(index, 1);
  localStorage.setItem('klvFavorites', JSON.stringify(favs));
  window.renderFavorites(); // re-render the page
};

// Clear all favorites
window.clearAllFavorites = function() {
  if(confirm("Are you sure you want to delete all favorites?")) {
    localStorage.setItem('klvFavorites', JSON.stringify([]));
    window.renderFavorites();
  }
};

window.showKLVToast = function(message) {
  // Check if toast already exists, remove it if so
  var existingToast = document.getElementById('klv-toast');
  if (existingToast) {
    existingToast.remove();
  }

  // Create the toast element
  var toast = document.createElement('div');
  toast.id = 'klv-toast';
  toast.innerText = message;
  
  // Style it to look like your website
  toast.style.position = 'fixed';
  toast.style.bottom = '30px';
  toast.style.left = '50%';
  toast.style.transform = 'translateX(-50%)';
  toast.style.background = 'var(--red)';
  toast.style.color = 'white';
  toast.style.padding = '16px 32px';
  toast.style.borderRadius = '99px';
  toast.style.fontWeight = '700';
  toast.style.fontSize = '1.1rem';
  toast.style.boxShadow = '0 10px 30px rgba(211,47,47,0.4)';
  toast.style.zIndex = '9999';
  toast.style.opacity = '0';
  toast.style.transition = 'opacity 0.3s ease, bottom 0.3s ease';
  
  document.body.appendChild(toast);

  // Fade it in
  setTimeout(function() {
    toast.style.opacity = '1';
    toast.style.bottom = '50px';
  }, 10);

  // Fade it out and remove after 3 seconds
  setTimeout(function() {
    toast.style.opacity = '0';
    toast.style.bottom = '30px';
    setTimeout(function() {
      toast.remove();
    }, 300);
  }, 3000);
};


