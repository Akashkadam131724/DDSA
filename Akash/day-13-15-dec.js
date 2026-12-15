// level order traversel 

var levelOrder = function (root) {
  if (root === null) return [];

  let res = [];
  let que = [root];

  while (que.length > 0) {
    let size = que.length;
    let level = [];

    for (let i = 0; i < size; i++) {
      let node = que.shift();
      level.push(node.val);
      if (node.left) que.push(node.left);
      if (node.right) que.push(node.right);
    }

    res.push(level);
  }

  return res;
};

