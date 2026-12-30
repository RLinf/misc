/* Rondo preview — task list and baselines. Categories are provisional (preview only).
   dyn: motion = objects in motion, process = process evolution, info = task-information update
   emb: H = FR3 + dexterous hand (10), B = bimanual gripper port (8); every task runs on the Panda gripper. */
window.RONDO_TASKS = [
  { id: 'C-TR-01', name: 'Pick Parcel', sc: 'logistics', dyn: ['motion'], emb: [], scene: 'conveyor' },
  { id: 'C-TR-02', name: 'Sort Parcels', sc: 'logistics', dyn: ['motion'], emb: [], scene: 'conveyor' },
  { id: 'W-U01', name: 'Slice Banana', sc: 'logistics', dyn: ['motion'], emb: ['H'], scene: 'filling' },
  { id: 'W-U02', name: 'Stack Bowls', sc: 'household', dyn: ['motion'], emb: ['H', 'B'], scene: 'turntable' },
  { id: 'W-U03', name: 'Slot Tools', sc: 'logistics', dyn: ['motion'], emb: [], scene: 'cabinet' },
  { id: 'W-U07', name: 'Hang Mug', sc: 'household', dyn: ['motion'], emb: [], scene: 'conveyor' },
  { id: 'W-U08', name: 'Stamp Sheets', sc: 'logistics', dyn: ['motion'], emb: ['H', 'B'], scene: 'conveyor' },
  { id: 'W-U12', name: 'Probe Buttons', sc: 'logistics', dyn: ['motion', 'info'], emb: [], scene: 'conveyor' },
  { id: 'W-U14', name: 'Reload Order', sc: 'logistics', dyn: ['motion', 'info'], emb: [], scene: 'conveyor' },
  { id: 'W-U15', name: 'Build Largest Number', sc: 'logistics', dyn: ['motion'], emb: ['H', 'B'], scene: 'turntable' },
  { id: 'W-U17', name: 'Match Rod and Groove', sc: 'logistics', dyn: ['motion'], emb: [], scene: 'conveyor' },
  { id: 'D-LEAK-02', name: 'Stop Leak', sc: 'household', dyn: ['process'], emb: ['H', 'B'], scene: 'filling' },
  { id: 'F-DEV-01', name: 'Fill Cup', sc: 'household', dyn: ['process', 'motion'], emb: [], scene: 'filling' },
  { id: 'BASKET-RECOVER-01', name: 'Catch Balls', sc: 'household', dyn: ['motion'], emb: [], scene: 'rolling' },
  { id: 'BALL-REFLECT-01', name: 'Bank Ball', sc: 'household', dyn: ['motion'], emb: [], scene: 'rolling' },
  { id: 'TRACK-CLEAR-01', name: 'Clear Track', sc: 'household', dyn: ['motion'], emb: [], scene: 'rolling' },
  { id: 'WIND-SHIELD-01', name: 'Block Wind', sc: 'household', dyn: ['motion', 'process'], emb: [], scene: 'rolling' },
  { id: 'CUP-SEARCH-01', name: 'Find Ball', sc: 'household', dyn: ['motion'], emb: ['H', 'B'], scene: 'turntable' },
  { id: 'WORD-ASSEMBLY-01', name: 'Spell RONDO', sc: 'household', dyn: ['motion'], emb: ['H', 'B'], scene: 'turntable' },
  { id: 'BOOK-EXTRACT-01', name: 'Pull Yellow Book', sc: 'household', dyn: ['motion'], emb: ['H', 'B'], scene: 'cabinet' },
  { id: 'COLD-RETRIEVE-01', name: 'Fetch Iced Drink', sc: 'household', dyn: ['process'], emb: ['H', 'B'], scene: 'cabinet' },
  { id: 'LID-PROP-01', name: 'Fetch Wrench', sc: 'household', dyn: ['motion'], emb: [], scene: 'cabinet' },
  { id: 'CARTON-SHIP-01', name: 'Pack and Ship Carton', sc: 'logistics', dyn: ['motion'], emb: ['H'], scene: 'conveyor' },
  { id: 'PANCAKE-FLIP-01', name: 'Sear Steak', sc: 'household', dyn: ['process'], emb: [], scene: 'sparks' },
  { id: 'L-TITRATE-01', name: 'Titrate Solution', sc: 'laboratory', dyn: ['process'], emb: [], scene: 'titration' },
  { id: 'L-EXTRACT-01', name: 'Separate Layers', sc: 'laboratory', dyn: ['process'], emb: [], scene: 'titration' },
  { id: 'L-DISTILL-01', name: 'Collect Distillate', sc: 'laboratory', dyn: ['process'], emb: [], scene: 'sparks' },
  { id: 'L-CARBONATE-01', name: 'Carbonate Limewater', sc: 'laboratory', dyn: ['process'], emb: [], scene: 'titration' },
  { id: 'R-FOAM-01', name: 'Dose Antifoam', sc: 'laboratory', dyn: ['process'], emb: [], scene: 'titration' },
  { id: 'R-PICKLE-01', name: 'Derust Plate', sc: 'laboratory', dyn: ['process'], emb: [], scene: 'titration' },
  { id: 'R-ELECTRORECOVERY-01', name: 'Plate Copper', sc: 'laboratory', dyn: ['process'], emb: [], scene: 'titration' },
  { id: 'R-IRON-OXYGEN-01', name: 'Burn Iron', sc: 'laboratory', dyn: ['process'], emb: [], scene: 'sparks' },
  // held-out compositional tasks (the 10 official single-arm composites)
  { id: 'C-EXTRACT-TITRATE', name: 'Separate and Assay Sample', sc: 'laboratory', dyn: ['process'], emb: [], scene: 'titration', held: true },
  { id: 'C-PICKLE-IRON-OXYGEN', name: 'Process Iron Wire', sc: 'laboratory', dyn: ['process'], emb: [], scene: 'sparks', held: true },
  { id: 'TRACK-PACK-01', name: 'Clear and Pack Obstacles', sc: 'household', dyn: ['motion'], emb: [], scene: 'rolling', held: true },
  { id: 'CUP-BOUNCE-01', name: 'Bank Hidden Ball', sc: 'household', dyn: ['motion'], emb: [], scene: 'turntable', held: true },
  { id: 'C-ORDER-CARTON-LAPTOP', name: 'Pack Order', sc: 'logistics', dyn: ['motion', 'info'], emb: [], scene: 'conveyor', held: true },
  { id: 'C-BOWL-SETS', name: 'Nest Bowl Sets', sc: 'household', dyn: ['motion'], emb: [], scene: 'conveyor', held: true },
  { id: 'DRAWER-DISPATCH-01', name: 'Dispatch Parcels', sc: 'logistics', dyn: ['motion'], emb: [], scene: 'conveyor', held: true },
  { id: 'W-CUP-RESCUE-01', name: 'Rack Two Mugs', sc: 'household', dyn: ['motion'], emb: [], scene: 'conveyor', held: true },
  { id: 'C-STEAK-SERVICE', name: 'Fetch and Serve Steak', sc: 'household', dyn: ['process'], emb: [], scene: 'sparks', held: true },
  { id: 'C-PROP-TOOL-SORT-01', name: 'Prop and Sort Tools', sc: 'logistics', dyn: ['motion'], emb: [], scene: 'cabinet', held: true },
];

// held-out compositional tasks shown as "A + B → C" (base tasks are training tasks)
window.RONDO_COMPOSE = [
  { c: 'C-EXTRACT-TITRATE', a: 'L-EXTRACT-01', b: 'L-TITRATE-01', sa: 'Extract into the receiving cup', sb: 'Titrate the collected sample', carry: 'volume · composition · elapsed ' + tex(String.raw`t_{\text{sim}}`) + '' },
  { c: 'C-PICKLE-IRON-OXYGEN', a: 'R-PICKLE-01', b: 'R-IRON-OXYGEN-01', sa: 'Pickle the part, pull it out in time', sb: 'Burn it in oxygen', carry: 'surface state · elapsed ' + tex(String.raw`t_{\text{sim}}`) + '' },
  { c: 'C-STEAK-SERVICE', a: 'COLD-RETRIEVE-01', b: 'PANCAKE-FLIP-01', sa: 'Take the tray out, close the cabinet', sb: 'Sear one side, serve with the spatula', carry: 'cabinet temperature · steak doneness · elapsed ' + tex(String.raw`t_{	ext{sim}}`) + '' },
];

window.RONDO_BASELINES = [
  { group: 'Vision–language–action models', rows: [
    { name: 'GR00T N1.7', fam: 'VLA' },
    { name: 'π0.5', fam: 'VLA' },
  ] },
  { group: 'World-model-based policies (tentative)', rows: [
    { name: 'DreamZero', fam: 'WAM' },
    { name: 'Cosmos Policy', fam: 'video model' },
  ] },
  { group: 'Agents · shared execution harness', rows: [
    { name: 'GPT-6 Astra', fam: 'agent' },
    { name: 'Claude Opus 5.5', fam: 'agent' },
    { name: 'DeepSeek-V4.1-Flash', fam: 'agent' },
    { name: 'Gemini-4-Argon', fam: 'agent' },
  ] },
];


/* 02 Tasks gallery: the official grouped task list (73 items = 57 tasks; RBench task spec minus 4 non-tri-embodiment variants), in its order and numbering.
   Footage = latest HF EDuoLong/tasks-show: single-arm-gripper/<ID> → media/<ID>/, single-arm-dexterous/verified/<ID> → media/hand/<ID>/ (successful runs only; the top-level hand clips are 0/100 attempts),
   dual-arm-gripper/<ID> → media/bi/<ID>/, dual-arm-dexterous/<ID> → media/bi-hand/<ID>/.
   v: 1 = footage published; tasks without footage show as "Recording" cards. */
(() => {
  const L = rows => rows.map(([no, id, name, v]) => ({ no, id, name, v: !!v }));
  window.RONDO_GROUPS = [
    { k: 'arm-grip', name: 'Single-arm · gripper', dir: '', secs: [
      { name: 'Atomic', items: L([
        ['01','C-TR-01','Pick Parcel',1], ['02','C-TR-02','Sort Parcels',1], ['03','W-U15','Build Largest Number',1],
        ['04','W-U17','Match Rod and Groove',1], ['05','W-U12','Probe Buttons',1], ['06','F-DEV-01','Fill Cup',1],
        ['07','D-LEAK-02','Stop Leak',1], ['08','L-DISTILL-01','Collect Distillate',1], ['09','W-U01','Slice Banana',1],
        ['10','W-U02','Stack Bowls',1], ['11','W-U03','Slot Tools',1], ['12','W-U07','Hang Mug',1],
        ['13','W-U08','Stamp Sheets',1], ['14','W-U14','Reload Order',1], ['15','L-TITRATE-01','Titrate Solution',1],
        ['16','L-EXTRACT-01','Separate Layers',1], ['17','BOOK-EXTRACT-01','Pull Yellow Book',1], ['18','BASKET-RECOVER-01','Catch Balls',1],
        ['19','COLD-RETRIEVE-01','Fetch Iced Drink',1], ['20','CARTON-SHIP-01','Pack and Ship Carton',1], ['21','LID-PROP-01','Fetch Wrench',1],
        ['22','WORD-ASSEMBLY-01','Spell RONDO',1], ['23','WIND-SHIELD-01','Block Wind',1], ['24','BALL-REFLECT-01','Bank Ball',1],
        ['25','TRACK-CLEAR-01','Clear Track',1], ['26','CUP-SEARCH-01','Find Ball',1], ['27','PANCAKE-FLIP-01','Sear Steak',1],
        ['28','R-FOAM-01','Dose Antifoam',1], ['29','R-PICKLE-01','Derust Plate',1], ['30','R-ELECTRORECOVERY-01','Plate Copper',1],
        ['31','R-IRON-OXYGEN-01','Burn Iron',1], ['32','L-CARBONATE-01','Carbonate Limewater',1],
      ]) },
      { name: 'Composite', items: L([
        ['33','TRACK-PACK-01','Clear and Pack Obstacles',1], ['34','CUP-BOUNCE-01','Bank Hidden Ball',1], ['35','C-ORDER-CARTON-LAPTOP','Pack Order',1],
        ['36','C-BOWL-SETS','Nest Bowl Sets',1], ['37','C-EXTRACT-TITRATE','Separate and Assay Sample',1], ['38','C-PICKLE-IRON-OXYGEN','Process Iron Wire',1],
        ['39','DRAWER-DISPATCH-01','Dispatch Parcels',1], ['40','W-CUP-RESCUE-01','Rack Two Mugs',1], ['41','C-STEAK-SERVICE','Fetch and Serve Steak',1],
        ['42','C-PROP-TOOL-SORT-01','Prop and Sort Tools',1],
      ]) },
    ] },
    { k: 'arm-hand', name: 'Single-arm · dexterous hand', dir: 'hand/', secs: [{ items: L([
      // 12-04: footage = human-teleop successes (human_teleop_8_hd_1280x960, Feishu); per official task spec (RBench-77项任务描述与指令, PR #164): 8 single-arm dexterous tasks (all also have single-arm + bimanual gripper versions)
      ['03','W-U15','Build Largest Number',1], ['07','D-LEAK-02','Stop Leak',1],
      ['10','W-U02','Stack Bowls',1], ['13','W-U08','Stamp Sheets',1], ['17','BOOK-EXTRACT-01','Pull Yellow Book',1],
      ['19','COLD-RETRIEVE-01','Fetch Iced Drink',1],
      ['22','WORD-ASSEMBLY-01','Spell RONDO',1], ['26','CUP-SEARCH-01','Find Ball',1],
    ]) }] },
    { k: 'bi-grip', name: 'Bimanual · gripper', dir: 'bi/', secs: [{ items: L([
      ['03','W-U15-DUAL','Build Largest Number',1], ['07','D-LEAK-02-DUAL','Stop Leak',1], ['10','W-U02-DUAL','Stack Bowls',1],
      ['13','W-U08','Stamp Sheets',1], ['17','BOOK-EXTRACT-DUAL-01','Pull Yellow Book',1],
      ['19','COLD-RETRIEVE-DUAL-01','Fetch Iced Drink',1], ['22','B-WORD-ASSEMBLY-01','Spell RONDO',1],
      ['26','B-CUP-SEARCH-01','Find Ball',1], ['43','B-TOOLBOX-01','Fetch Tool from Box',1], ['44','B-LABEL-UP-03','Flip Parcel',1],
      ['45','B-COFFEE-01','Brew Coffee',1], ['46','B-MATCH-LAMP-01','Light Lamp and Recycle Match',1], ['47','B-TRAY-BALL-01','Tilt Tray',1],
      ['48','B-KIT-COMPLETE-01','Complete Kit',1], ['49','B-ORDER-KIT-01','Assemble Kit',1], ['50','B-ROT-INSERT-01','Insert Pins',1],
      ['51','B-TOMATO-CONVEYOR-01','Harvest Tomato',1], ['52','B-LEGO-PYRAMID-CONVEYOR-01','Build Pyramid',1],
    ]) }] },
    { k: 'bi-hand', name: 'Bimanual · dexterous hand', dir: 'bi-hand/', secs: [{ items: L([
      ['53','DX-EGG-01','Load Eggs',1], ['54','DX-JET-01','Catch Jet',1], ['55','DX-PETRI-01','Pour Agar',1],
      ['56','DX-TITRATE-01','Swirl Flask',1], ['57','DX-TEA-01','Pour Tea',1],
    ]) }] },
  ];
  /* five capability dimensions (paper, Sec. 3.1.1); RONDO_CAP = primary label of every configuration,
     keyed by media path (dir + id), from research/rua/能力标签/final_labels_73.csv */
  window.RONDO_CAPS = [
    { k: 'TS', name: 'Target Selection' }, { k: 'PC', name: 'Precise Execution' }, { k: 'MA', name: 'Motion Prediction' },
    { k: 'FR', name: 'Reactive Control' }, { k: 'LHP', name: 'Long-Horizon Planning' },
  ];
  window.RONDO_CAP = {"C-TR-01":"TS","C-TR-02":"TS","W-U15":"TS","W-U17":"PC","W-U12":"TS","F-DEV-01":"FR","D-LEAK-02":"FR","L-DISTILL-01":"FR","W-U01":"PC","W-U02":"PC","W-U03":"PC","W-U07":"MA","W-U08":"MA","W-U14":"TS","L-TITRATE-01":"FR","L-EXTRACT-01":"FR","BOOK-EXTRACT-01":"PC","BASKET-RECOVER-01":"MA","COLD-RETRIEVE-01":"FR","CARTON-SHIP-01":"LHP","LID-PROP-01":"PC","WORD-ASSEMBLY-01":"TS","WIND-SHIELD-01":"PC","BALL-REFLECT-01":"MA","TRACK-CLEAR-01":"MA","CUP-SEARCH-01":"TS","PANCAKE-FLIP-01":"FR","R-FOAM-01":"FR","R-PICKLE-01":"FR","R-ELECTRORECOVERY-01":"FR","R-IRON-OXYGEN-01":"LHP","L-CARBONATE-01":"FR","TRACK-PACK-01":"LHP","CUP-BOUNCE-01":"MA","C-ORDER-CARTON-LAPTOP":"TS","C-BOWL-SETS":"PC","C-EXTRACT-TITRATE":"LHP","C-PICKLE-IRON-OXYGEN":"LHP","DRAWER-DISPATCH-01":"TS","W-CUP-RESCUE-01":"PC","C-STEAK-SERVICE":"LHP","C-PROP-TOOL-SORT-01":"LHP","hand/W-U15":"TS","hand/D-LEAK-02":"FR","hand/W-U02":"PC","hand/W-U08":"MA","hand/BOOK-EXTRACT-01":"PC","hand/COLD-RETRIEVE-01":"FR","hand/WORD-ASSEMBLY-01":"TS","hand/CUP-SEARCH-01":"TS","bi/W-U15-DUAL":"TS","bi/D-LEAK-02-DUAL":"FR","bi/W-U02-DUAL":"PC","bi/W-U08":"MA","bi/BOOK-EXTRACT-DUAL-01":"PC","bi/COLD-RETRIEVE-DUAL-01":"FR","bi/B-WORD-ASSEMBLY-01":"TS","bi/B-CUP-SEARCH-01":"TS","bi/B-TOOLBOX-01":"MA","bi/B-LABEL-UP-03":"TS","bi/B-COFFEE-01":"FR","bi/B-MATCH-LAMP-01":"LHP","bi/B-TRAY-BALL-01":"FR","bi/B-KIT-COMPLETE-01":"TS","bi/B-ORDER-KIT-01":"TS","bi/B-ROT-INSERT-01":"MA","bi/B-TOMATO-CONVEYOR-01":"PC","bi/B-LEGO-PYRAMID-CONVEYOR-01":"PC","bi-hand/DX-EGG-01":"MA","bi-hand/DX-JET-01":"FR","bi-hand/DX-PETRI-01":"FR","bi-hand/DX-TITRATE-01":"FR","bi-hand/DX-TEA-01":"FR"};
})();
