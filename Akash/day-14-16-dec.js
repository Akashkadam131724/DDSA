var isSameTree = function (p, q) {
  if (p === null && q === null) return true;
  if (p === null || q === null) return false;
  if (p.val !== q.val) return false;
  let left = isSameTree(p.left, q.left);
  let right = isSameTree(p.right, q.right);

  return left && right;

};

var isSymmetric = function (root) {
  // if (root === null) return true;

  function isMirror(p, q) {
    if (p === null && q === null) return true;
    if (p === null || q === null) return false;
    if (p.val !== q.val) return false
    let left = isMirror(p.left, q.right);
    let right = isMirror(p.right, q.left);

    return left && right;
  }

  return isMirror(root.left, root.right);

};

var invertTree = function (root) {
  if (root === null) return null;

  let temp = root.left;
  root.left = root.right;
  root.right = temp;

  invertTree(root.left);
  invertTree(root.right);

  return root;
};

function isSame(p, q) {
  if (p === null && q === null) return true;
  if (p === null || q === null) return false;
  if (p.val !== q.val) return false;
  let left = isSame(p.left, q.left);
  let right = isSame(p.right, q.right);

  return left && right;
}

var isSubtree = function (root, subRoot) {
  if (!root) return false;
  if (!subRoot) return true;

  if (root.val === subRoot.val) {
    if (isSame(root, subRoot)) return true;

  }

  return isSubtree(root.left, subRoot) ||
    isSubtree(root.right, subRoot);;

};

var flipEquiv = function (root1, root2) {

};